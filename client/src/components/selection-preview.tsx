import { motion } from "framer-motion";
import { User, Mail, Github, Linkedin, ExternalLink } from "lucide-react";

interface SelectionPreviewProps {
  optionId: string;
  title: string;
}

// Portfolio website preview component
function PortfolioPreview() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 transform scale-90">
      {/* Header */}
      <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
              <User className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-800 dark:text-white">김디자이너</span>
          </div>
          <div className="flex space-x-3 text-xs text-gray-600 dark:text-gray-400">
            <span>홈</span>
            <span>작품</span>
            <span>소개</span>
            <span>연락</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-4 py-6 text-center bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <h1 className="text-lg font-bold text-gray-800 dark:text-white mb-1">UI/UX 디자이너</h1>
        <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">사용자 중심의 디자인을 만듭니다</p>
        <div className="inline-flex px-3 py-1 bg-purple-500 text-white text-xs rounded-full">
          포트폴리오 보기
        </div>
      </div>

      {/* Projects Grid */}
      <div className="px-4 py-4">
        <h2 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">최근 프로젝트</h2>
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-md relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs text-gray-600 dark:text-gray-300">프로젝트 {i}</span>
              </div>
              <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3 h-3 text-purple-500" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center space-x-4">
          <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          <Github className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          <Linkedin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
        </div>
      </div>
    </div>
  );
}

const previewComponents: Record<string, React.ComponentType> = {
  portfolio: PortfolioPreview
};

export function SelectionPreview({ optionId, title }: SelectionPreviewProps) {
  const PreviewComponent = previewComponents[optionId];
  
  if (!PreviewComponent) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto mb-8"
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2" data-testid="text-preview-title">
            선택됨: {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">실제 구현 예시:</p>
        </div>
        
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-md w-full"
            whileHover={{ scale: 1.02 }}
          >
            <PreviewComponent />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}