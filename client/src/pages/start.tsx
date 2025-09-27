import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Check, RefreshCw, Home, LogIn, LogOut, User } from "lucide-react";
import { Link } from "wouter";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useSelection } from "@/hooks/use-selection";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/hooks/useAuth";
import { projectExamples } from "@/data/project-examples";
import { ContentItem } from "@shared/schema";

export default function StartPage() {
  const {
    projectDescription,
    updateProjectDescription,
    previousProjectDescription,
    undoProjectDescription
  } = useSelection();

  const [isStarting, setIsStarting] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const { user, isAuthenticated, isLoading } = useAuth();

  // Show login dialog when user is not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setShowLoginDialog(true);
    } else {
      setShowLoginDialog(false);
    }
  }, [isAuthenticated, isLoading]);

  // Fetch dynamic content
  const { data: contentItems = [] } = useQuery<ContentItem[]>({
    queryKey: ['/api/content'],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Helper function to get content by key with fallback
  const getContent = (key: string, fallback: string): string => {
    const item = contentItems.find(item => item.key === key);
    return item?.value || fallback;
  };

  const handleGetStarted = () => {
    if (!isAuthenticated) {
      setShowLoginDialog(true);
      return;
    }
    setIsStarting(true);
    setTimeout(() => {
      window.location.href = "/wizard/1";
    }, 500);
  };

  const handleLogin = () => {
    window.location.href = '/login';
  };

  const features = [
    { icon: Sparkles, text: "8번의 클릭만으로" },
    { icon: Zap, text: "AI 맞춤 디자인" },
    { icon: Check, text: "즉시 사용 가능" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              {getContent('homepage_title', '바이브 캔버스')}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-300">
                  <User className="w-4 h-4" />
                  <span>{user?.firstName || user?.email}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    try {
                      const response = await fetch('/api/auth/logout', { method: 'POST' });
                      if (response.ok) {
                        window.location.href = '/';
                      }
                    } catch (error) {
                      console.error('Logout error:', error);
                      window.location.href = '/';
                    }
                  }}
                  className="text-gray-600 dark:text-gray-300"
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4 mr-1" />
                  로그아웃
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.href = '/login'}
                className="text-purple-600 dark:text-purple-400 border-purple-300 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900"
                data-testid="button-login"
              >
                <LogIn className="w-4 h-4 mr-1" />
                로그인
              </Button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 min-h-[calc(100vh-100px)] flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                {getContent('homepage_subtitle', 'VIBE CANVAS')}
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              {getContent('homepage_description', '8번의 클릭 만으로 나만의 웹 사이트를 만들어보세요.')}
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-200/50 dark:border-gray-700/50"
                >
                  <feature.icon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Project Description Input - Main Focus */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-12"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl shadow-purple-500/10 max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                어떤 사이트를 만들고 싶으신가요?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                당신의 아이디어를 간단히 설명해주세요. AI가 완벽한 디자인을 제안해드릴게요.
              </p>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">프로젝트 설명</span>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => {
                          const randomIndex = Math.floor(Math.random() * projectExamples.length);
                          updateProjectDescription && updateProjectDescription(projectExamples[randomIndex]);
                        }}
                        variant="outline"
                        size="sm"
                        className="h-7 px-2 text-xs text-purple-600 dark:text-purple-400 border-purple-300 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900"
                        data-testid="button-home-random-description"
                      >
                        <RefreshCw className="w-3 h-3 mr-1" />
                        랜덤 생성
                      </Button>
                      {previousProjectDescription && previousProjectDescription !== projectDescription && (
                        <Button
                          onClick={undoProjectDescription}
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-xs text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900"
                          data-testid="button-home-undo-description"
                        >
                          <RefreshCw className="w-3 h-3 mr-1 scale-x-[-1]" />
                          되돌리기
                        </Button>
                      )}
                    </div>
                  </div>
                  <Textarea
                    value={projectDescription || ""}
                    onChange={(e) => updateProjectDescription && updateProjectDescription(e.target.value)}
                    placeholder="예: 개인 포트폴리오 웹사이트를 만들고 싶습니다. 미니멀하고 깔끔한 디자인으로, 제 작업물들을 잘 보여줄 수 있었으면 좋겠어요."
                    className="min-h-32 text-base leading-relaxed resize-none border-2 border-gray-200 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-700/50 focus:bg-white dark:focus:bg-gray-700 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 text-gray-600 dark:text-gray-300 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    data-testid="textarea-home-project-description"
                  />
                </div>
                
                <Button
                  onClick={handleGetStarted}
                  disabled={isStarting}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] text-lg group"
                  data-testid="button-start-journey"
                >
                  {isStarting ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <span>디자인 여정 시작하기</span>
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              무료로 시작하세요 • 즉시 사용 가능
            </p>
            <Link href="/admin/stats">
              <span className="text-xs text-gray-400 dark:text-gray-500 hover:text-purple-500 dark:hover:text-purple-400 transition-colors cursor-pointer">
                관리자
              </span>
            </Link>
          </motion.div>
        </div>
      </main>

      {/* Login Required Dialog */}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span>VIBE CANVAS</span>
              </div>
            </DialogTitle>
            <DialogDescription className="text-center">
              나만의 디자인 시스템을 만들어보세요!
              <br />
              이메일로 간편하게 시작하세요.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col space-y-4 mt-6">
            <Button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02]"
              data-testid="dialog-login-button"
            >
              <LogIn className="w-4 h-4 mr-2" />
              매직링크로 시작하기
            </Button>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              비밀번호 없는 안전한 이메일 인증으로 로그인됩니다.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}