import { X, Copy, Download, Check, ExternalLink, Github, Globe } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useSelectionContext } from "@/contexts/selection-context";

interface MarkdownModalProps {
  markdown: string;
  isOpen: boolean;
  onClose: () => void;
}

export function MarkdownModal({ markdown, isOpen, onClose }: MarkdownModalProps) {
  const [copied, setCopied] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const { toast } = useToast();
  const { selections, projectDescription } = useSelectionContext();

  if (!isOpen) return null;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = markdown;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadMarkdown = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vibe-canvas-design-system.md';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const openReplit = async () => {
    // Copy markdown to clipboard first
    await copyToClipboard();
    // Open Replit in a new tab
    window.open('https://replit.com/', '_blank');
  };

  const deployToGitHub = async () => {
    if (!projectDescription?.trim()) {
      toast({
        title: "프로젝트 설명 필요",
        description: "GitHub 배포를 위해 프로젝트 설명을 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    setIsDeploying(true);
    try {
      // Generate repository name from project description
      const repoName = `vibe-canvas-${Date.now()}`;
      
      const response = await fetch('/api/deploy-website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          designSystem: { selections },
          projectDescription,
          repositoryName: repoName,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.details || error.error || '배포 실패');
      }

      const result = await response.json();
      
      toast({
        title: "🎉 배포 완료!",
        description: `웹사이트가 성공적으로 배포되었습니다. GitHub Pages에서 확인하세요.`,
      });

      // Open the deployed website
      if (result.website?.url) {
        window.open(result.website.url, '_blank');
      }
    } catch (error) {
      console.error('Deployment error:', error);
      toast({
        title: "배포 실패",
        description: error instanceof Error ? error.message : "배포 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      data-testid="markdown-modal"
    >
      <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col">
        {/* Sticky Header with Close Button */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 rounded-t-2xl px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center z-10">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">생성된 마크다운</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            data-testid="close-modal"
            aria-label="모달 닫기"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 sm:p-4">
            <pre className="text-xs sm:text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap font-mono">
              {markdown}
            </pre>
          </div>
          
          <div className="mt-4 space-y-4">
            <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-xs sm:text-sm text-blue-800 dark:text-blue-200">
                <strong>🚀 GitHub 배포:</strong> 선택하신 디자인으로 실제 웹사이트를 자동 생성하고 GitHub Pages로 배포합니다. 
                프로젝트 설명이 있어야 배포가 가능합니다.
              </p>
            </div>
            
            <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
              <p className="text-xs sm:text-sm text-orange-800 dark:text-orange-200">
                <strong>💡 레플릿 사용법:</strong> 아래 "레플릿으로 바로 가기" 버튼을 클릭하면 마크다운이 자동으로 복사되고 레플릿이 열립니다. 
                레플릿에서 새 프로젝트를 만든 후 README.md 파일이나 새 파일을 생성하여 복사된 내용을 붙여넣으세요.
              </p>
            </div>
          </div>
        </div>
        
        {/* Sticky Footer with Action Buttons */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-900 rounded-b-2xl px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col gap-3">
            {/* Primary action - GitHub Deploy */}
            <button
              onClick={deployToGitHub}
              disabled={isDeploying || !projectDescription?.trim()}
              className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 text-base"
              data-testid="github-deploy-button"
            >
              {isDeploying ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>배포 중...</span>
                </>
              ) : (
                <>
                  <Github className="w-4 h-4" />
                  <span>GitHub로 웹사이트 배포하기</span>
                  <Globe className="w-4 h-4" />
                </>
              )}
            </button>
            
            {/* Secondary actions */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={openReplit}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
                data-testid="replit-button"
              >
                <ExternalLink className="w-4 h-4" />
                <span>레플릿으로 바로 가기</span>
              </button>
              
              <button
                onClick={copyToClipboard}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
                data-testid="copy-button"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '복사됨!' : '클립보드에 복사'}</span>
              </button>
              
              <button
                onClick={downloadMarkdown}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
                data-testid="download-button"
              >
                <Download className="w-4 h-4" />
                <span>다운로드</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
