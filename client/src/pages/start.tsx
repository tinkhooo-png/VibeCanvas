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
    window.location.href = '/api/login';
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
      <header className="relative z-10 p-3 sm:p-4 md:p-6">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </div>
            <span className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white">
              {getContent('homepage_title', '바이브 캔버스')}
            </span>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            {isAuthenticated ? (
              <div className="flex items-center space-x-1 sm:space-x-2">
                <div className="flex items-center space-x-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <User className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">{user?.firstName || user?.email}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = '/api/logout'}
                  className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm px-2 sm:px-3 py-1"
                  data-testid="button-logout"
                >
                  <LogOut className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                  <span className="hidden sm:inline">로그아웃</span>
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.href = '/api/login'}
                className="text-purple-600 dark:text-purple-400 border-purple-300 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900 text-xs sm:text-sm px-2 sm:px-3 py-1"
                data-testid="button-login"
              >
                <LogIn className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">구글 로그인</span>
                <span className="sm:hidden">로그인</span>
              </Button>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 min-h-[calc(100vh-100px)] flex items-center justify-center px-3 sm:px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-5 md:mb-6 leading-tight px-2">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                {getContent('homepage_subtitle', 'VIBE CANVAS')}
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-7 md:mb-8 max-w-2xl mx-auto px-4 leading-snug sm:leading-normal">
              {getContent('homepage_description', '8번의 클릭 만으로 나만의 웹 사이트를 만들어보세요.')}
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10 md:mb-12 px-2">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-1.5 sm:space-x-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200/50 dark:border-gray-700/50"
                >
                  <feature.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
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
            className="mb-8 sm:mb-10 md:mb-12"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl shadow-purple-500/10 max-w-3xl mx-auto">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 px-2">
                어떤 사이트를 만들고 싶으신가요?
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 mb-5 sm:mb-6 md:mb-8 px-2">
                당신의 아이디어를 간단히 설명해주세요. AI가 완벽한 디자인을 제안해드릴게요.
              </p>
              
              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">프로젝트 설명</span>
                    <div className="flex space-x-1 sm:space-x-2">
                      <Button
                        onClick={() => {
                          const randomIndex = Math.floor(Math.random() * projectExamples.length);
                          updateProjectDescription && updateProjectDescription(projectExamples[randomIndex]);
                        }}
                        variant="outline"
                        size="sm"
                        className="h-6 sm:h-7 px-1.5 sm:px-2 text-[10px] sm:text-xs text-purple-600 dark:text-purple-400 border-purple-300 dark:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900"
                        data-testid="button-home-random-description"
                      >
                        <RefreshCw className="w-2.5 h-2.5 sm:w-3 sm:h-3 sm:mr-1" />
                        <span className="hidden sm:inline">랜덤 생성</span>
                      </Button>
                      {previousProjectDescription && previousProjectDescription !== projectDescription && (
                        <Button
                          onClick={undoProjectDescription}
                          variant="outline"
                          size="sm"
                          className="h-6 sm:h-7 px-1.5 sm:px-2 text-[10px] sm:text-xs text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900"
                          data-testid="button-home-undo-description"
                        >
                          <RefreshCw className="w-2.5 h-2.5 sm:w-3 sm:h-3 sm:mr-1 scale-x-[-1]" />
                          <span className="hidden sm:inline">되돌리기</span>
                        </Button>
                      )}
                    </div>
                  </div>
                  <Textarea
                    value={projectDescription || ""}
                    onChange={(e) => updateProjectDescription && updateProjectDescription(e.target.value)}
                    placeholder="예: 개인 포트폴리오 웹사이트를 만들고 싶습니다. 미니멀하고 깔끔한 디자인으로, 제 작업물들을 잘 보여줄 수 있었으면 좋겠어요."
                    className="min-h-28 sm:min-h-32 md:min-h-36 text-xs sm:text-sm md:text-base leading-snug sm:leading-relaxed resize-none border-2 border-gray-200 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-700/50 focus:bg-white dark:focus:bg-gray-700 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 text-gray-600 dark:text-gray-300 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                    data-testid="textarea-home-project-description"
                  />
                </div>
                
                <Button
                  onClick={handleGetStarted}
                  disabled={isStarting}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 sm:py-3.5 md:py-4 px-6 sm:px-7 md:px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] text-sm sm:text-base md:text-lg group"
                  data-testid="button-start-journey"
                >
                  {isStarting ? (
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <span>디자인 여정 시작하기</span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 sm:ml-2 group-hover:translate-x-1 transition-transform" />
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
              구글 계정으로 로그인하고 시작하세요.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col space-y-4 mt-6">
            <Button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02]"
              data-testid="dialog-login-button"
            >
              <LogIn className="w-4 h-4 mr-2" />
              구글 계정으로 로그인
            </Button>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              로그인은 구글 계정을 통해 안전하게 처리됩니다.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}