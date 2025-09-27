import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagicLinkForm } from "@/components/magic-link-form";
import { QuickLoginForm } from "@/components/quick-login-form";
import { Link } from "wouter";

export default function LoginPage() {
  const [showQuickLogin, setShowQuickLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              홈으로 돌아가기
            </Button>
          </Link>
          
          <motion.h1
            className="text-3xl font-bold bg-gradient-to-r from-sunset-600 to-blue-600 bg-clip-text text-transparent mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            VIBE CANVAS
          </motion.h1>
          
          <p className="text-gray-600 dark:text-gray-300">
            바이브 캔버스에 오신 것을 환영합니다
          </p>
        </div>

        {/* Login Forms */}
        <AnimatePresence mode="wait">
          {showQuickLogin ? (
            <motion.div
              key="quick-login"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <QuickLoginForm
                onSuccess={() => {
                  // User will be redirected to home by auth state change
                }}
                onNeedMagicLink={() => setShowQuickLogin(false)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="magic-link"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <MagicLinkForm
                onSuccess={() => {
                  // Email sent, stay on this form to show success state
                }}
              />
              
              <div className="mt-4 text-center">
                <Button
                  variant="ghost"
                  onClick={() => setShowQuickLogin(true)}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                  data-testid="button-back-to-quick-login"
                >
                  이미 자동 로그인이 설정되어 있나요?
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>
            비밀번호 없는 안전한 로그인으로 <br />
            나만의 디자인 시스템을 만들어보세요
          </p>
        </motion.div>
      </div>
    </div>
  );
}