import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface MagicLinkFormProps {
  onSuccess?: () => void;
  className?: string;
}

export function MagicLinkForm({ onSuccess, className = "" }: MagicLinkFormProps) {
  const [email, setEmail] = useState("");
  const [autoLogin, setAutoLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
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
      const response = await apiRequest('POST', `/api/auth/request-magic-link`, {
        email: email.toLowerCase(),
        autoLogin,
      });

      const result = await response.json();
      if (result.success) {
        setEmailSent(true);
        toast({
          title: "📧 매직링크 전송 완료",
          description: "이메일을 확인하여 로그인을 완료해 주세요.",
        });
        onSuccess?.();
      } else {
        throw new Error(result.message || '이메일 전송에 실패했습니다.');
      }
    } catch (error: any) {
      console.error('Magic link request error:', error);
      toast({
        title: "전송 실패",
        description: error.message || "이메일 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <motion.div
        className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 ${className}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-center">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </motion.div>
          
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            매직링크 전송 완료! ✨
          </h3>
          
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            <strong>{email}</strong>로 로그인 링크를 보내드렸습니다.
          </p>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-left">
            <div className="flex items-start space-x-2">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800 dark:text-blue-300">
                <p className="font-medium mb-1">이메일을 확인해 주세요</p>
                <p>로그인 링크는 30분 후에 만료됩니다.</p>
              </div>
            </div>
          </div>
          
          <Button
            onClick={() => {
              setEmailSent(false);
              setEmail("");
              setAutoLogin(false);
            }}
            variant="outline"
            className="mt-4"
            data-testid="button-send-another"
          >
            다른 이메일로 전송
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center mb-6">
        <motion.div
          className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sunset-400 to-sunset-600 rounded-full mb-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        >
          <Sparkles className="w-8 h-8 text-white" />
        </motion.div>
        
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          바이브 디자인 정보와 뉴스레터를 받으시겠습니까?
        </h2>
        
        <p className="text-gray-600 dark:text-gray-300">
          이메일을 입력하시면 매직링크로 간편하게 시작할 수 있습니다
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            이메일 주소
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 h-12 text-base border-2 border-gray-300 dark:border-gray-600 focus:border-sunset-500 dark:focus:border-sunset-400"
              required
              disabled={isLoading}
              data-testid="input-email"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="auto-login"
            checked={autoLogin}
            onCheckedChange={(checked) => setAutoLogin(checked as boolean)}
            disabled={isLoading}
            data-testid="checkbox-auto-login"
          />
          <label
            htmlFor="auto-login"
            className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
          >
            이 디바이스에서 자동 로그인 (다음번에 이메일만 입력하면 바로 로그인)
          </label>
        </div>

        <Button
          type="submit"
          className="w-full h-12 bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-600 hover:to-sunset-700 text-white font-medium text-base"
          disabled={isLoading || !email}
          data-testid="button-request-magic-link"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <motion.div
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <span>매직링크 전송 중...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span>매직링크 받기</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          )}
        </Button>
      </form>

      <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
        <div className="flex items-start space-x-2">
          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-amber-800 dark:text-amber-300">
            <p className="font-medium mb-1">💡 매직링크 안내</p>
            <p>
              매직링크를 클릭하면 자동으로 회원가입이 완료됩니다. 
              다음번 접속 시에는 이메일 주소만 입력하시면 간편하게 로그인할 수 있어요.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}