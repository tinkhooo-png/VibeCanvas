import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface QuickLoginFormProps {
  onSuccess?: () => void;
  onNeedMagicLink?: () => void;
  className?: string;
}

export function QuickLoginForm({ onSuccess, onNeedMagicLink, className = "" }: QuickLoginFormProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.includes('@')) {
      toast({
        title: "이메일 형식 확인",
        description: "올바른 이메일 주소를 입력해 주세요.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiRequest('POST', `/api/auth/quick-login`, {
        email: email.toLowerCase(),
      });

      const result = await response.json();
      if (result.success) {
        toast({
          title: "🎉 로그인 성공",
          description: "바이브 캔버스에 오신 것을 환영합니다!",
        });
        
        // Invalidate user query to refresh auth state
        queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
        onSuccess?.();
      } else {
        throw new Error(result.message || '로그인에 실패했습니다.');
      }
    } catch (error: any) {
      console.error('Quick login error:', error);
      
      // If user not found or auto-login not enabled, show magic link option
      if (error.message?.includes('등록되지 않은') || error.message?.includes('자동 로그인이 활성화되지')) {
        toast({
          title: "매직링크 필요",
          description: error.message,
          variant: "destructive",
        });
        onNeedMagicLink?.();
      } else {
        toast({
          title: "로그인 실패",
          description: error.message || "로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-6">
        <motion.div
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mb-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        >
          <Zap className="w-8 h-8 text-white" />
        </motion.div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          빠른 로그인
        </h2>
        
        <p className="text-gray-600 dark:text-gray-300">
          이전에 자동 로그인을 설정하셨다면 이메일만 입력해 주세요
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="quick-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            이메일 주소
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="quick-email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 h-12 text-base border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400"
              required
              disabled={isLoading}
              data-testid="input-quick-email"
            />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium text-base"
          disabled={isLoading || !email}
          data-testid="button-quick-login"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <motion.div
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <span>로그인 중...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span>빠른 로그인</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          )}
        </Button>
      </form>

      <div className="mt-4 text-center">
        <Button
          variant="ghost"
          onClick={onNeedMagicLink}
          className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
          data-testid="button-need-magic-link"
        >
          처음 방문이거나 매직링크가 필요하세요?
        </Button>
      </div>
    </motion.div>
  );
}