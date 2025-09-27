import { X, Copy, Download, Check, ExternalLink } from "lucide-react";
import { useState, useRef } from "react";
import { Guestbook } from "./guestbook";

interface MarkdownModalProps {
  markdown: string;
  isOpen: boolean;
  onClose: () => void;
}

export function MarkdownModal({ markdown, isOpen, onClose }: MarkdownModalProps) {
  const [copied, setCopied] = useState(false);
  const [highlightFeedback, setHighlightFeedback] = useState(false);
  const guestbookRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const highlightAndScrollToFeedback = () => {
    setHighlightFeedback(true);
    guestbookRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => setHighlightFeedback(false), 3000);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      // Highlight feedback section after copy
      setTimeout(() => highlightAndScrollToFeedback(), 500);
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
      // Highlight feedback section after copy
      setTimeout(() => highlightAndScrollToFeedback(), 500);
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
    // Highlight feedback section after download
    setTimeout(() => highlightAndScrollToFeedback(), 500);
  };

  const openReplit = async () => {
    // Copy markdown to clipboard first
    try {
      await navigator.clipboard.writeText(markdown);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = markdown;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    // Open Replit in a new tab
    window.open('https://replit.com/', '_blank');
    // Highlight feedback section after opening Replit
    setTimeout(() => highlightAndScrollToFeedback(), 500);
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
          
          <div className="mt-4 p-3 sm:p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
            <p className="text-xs sm:text-sm text-orange-800 dark:text-orange-200">
              <strong>💡 레플릿 사용법:</strong> 아래 "레플릿으로 바로 가기" 버튼을 클릭하면 마크다운이 자동으로 복사되고 레플릿이 열립니다. 
              레플릿에서 새 프로젝트를 만든 후 README.md 파일이나 새 파일을 생성하여 복사된 내용을 붙여넣으세요.
            </p>
          </div>

          {/* Guestbook Section */}
          <div 
            ref={guestbookRef}
            className={`mt-6 transition-all duration-1000 rounded-lg ${
              highlightFeedback 
                ? 'bg-purple-50 dark:bg-purple-900/20 border-2 border-purple-300 dark:border-purple-600 p-4' 
                : 'bg-transparent'
            }`}
          >
            <Guestbook />
          </div>
        </div>
        
        {/* Sticky Footer with Action Buttons */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-900 rounded-b-2xl px-6 py-4 border-t border-gray-200 dark:border-gray-700">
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
  );
}
