import { X, Copy, Download, Check, ExternalLink, ArrowDown, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Guestbook } from "./guestbook";

interface MarkdownModalProps {
  markdown: string;
  isOpen: boolean;
  onClose: () => void;
}

export function MarkdownModal({ markdown, isOpen, onClose }: MarkdownModalProps) {
  const [copied, setCopied] = useState(false);
  const [highlightFeedback, setHighlightFeedback] = useState(false);
  const [showCopyGuide, setShowCopyGuide] = useState(false);
  const [showReplitGuide, setShowReplitGuide] = useState(false);
  const [blinkFeedback, setBlinkFeedback] = useState(false);
  const guestbookRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  // Helper function to clear all timers
  const clearAllTimers = () => {
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current = [];
  };

  // Start the guided interaction when modal opens
  useEffect(() => {
    if (isOpen) {
      // Show copy button guide after a brief delay
      const timer = setTimeout(() => setShowCopyGuide(true), 1500);
      timersRef.current.push(timer);
    } else {
      // Clear all timers and reset guides when modal closes
      clearAllTimers();
      setShowCopyGuide(false);
      setShowReplitGuide(false);
      setCopied(false);
      setHighlightFeedback(false);
      setBlinkFeedback(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const highlightAndScrollToFeedback = (): Promise<void> => {
    return new Promise((resolve) => {
      setHighlightFeedback(true);
      setBlinkFeedback(true);
      guestbookRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Blink feedback section multiple times with better timing
      const timers = [
        setTimeout(() => setBlinkFeedback(false), 600),
        setTimeout(() => setBlinkFeedback(true), 1000),
        setTimeout(() => setBlinkFeedback(false), 1400),
        setTimeout(() => setBlinkFeedback(true), 1800),
        setTimeout(() => {
          setBlinkFeedback(false);
          setHighlightFeedback(false);
          resolve();
        }, 2200)
      ];
      
      timersRef.current.push(...timers);
    });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setShowCopyGuide(false);
      
      // Show feedback section after copy success, then Replit guide
      const feedbackTimer = setTimeout(async () => {
        await highlightAndScrollToFeedback();
        // Show Replit guide only after feedback section is done
        const replitTimer = setTimeout(() => setShowReplitGuide(true), 300);
        timersRef.current.push(replitTimer);
      }, 500);
      
      const copiedTimer = setTimeout(() => setCopied(false), 3000);
      timersRef.current.push(feedbackTimer, copiedTimer);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = markdown;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setShowCopyGuide(false);
      
      // Show feedback section after copy success, then Replit guide
      const feedbackTimer = setTimeout(async () => {
        await highlightAndScrollToFeedback();
        // Show Replit guide only after feedback section is done
        const replitTimer = setTimeout(() => setShowReplitGuide(true), 300);
        timersRef.current.push(replitTimer);
      }, 500);
      
      const copiedTimer = setTimeout(() => setCopied(false), 3000);
      timersRef.current.push(feedbackTimer, copiedTimer);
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
    const timer = setTimeout(() => highlightAndScrollToFeedback(), 500);
    timersRef.current.push(timer);
  };

  const openReplit = async () => {
    // Copy markdown to clipboard first if not already copied
    if (!copied) {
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
    }
    // Open Replit in a new tab
    window.open('https://replit.com/', '_blank');
    setShowReplitGuide(false);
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
          
          {/* Step-by-step guide */}
          {showCopyGuide && (
            <div className="mb-4 p-4 bg-purple-50 dark:bg-purple-900/20 border-2 border-purple-300 dark:border-purple-600 rounded-lg shadow-purple-100 dark:shadow-purple-900/30 shadow-lg">
              <p className="text-sm text-purple-800 dark:text-purple-200 font-medium">
                <strong>👆 1단계:</strong> 먼저 아래 "클립보드에 복사" 버튼을 눌러주세요!
              </p>
            </div>
          )}
          
          {showReplitGuide && (
            <div className="mb-4 p-4 bg-orange-50 dark:bg-orange-900/20 border-2 border-orange-300 dark:border-orange-600 rounded-lg shadow-orange-100 dark:shadow-orange-900/30 shadow-lg">
              <p className="text-sm text-orange-800 dark:text-orange-200 font-medium">
                <strong>👆 2단계:</strong> 이제 "레플릿으로 바로 가기" 버튼을 눌러주세요!
              </p>
            </div>
          )}
          
          <div className="mt-4 p-3 sm:p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg">
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <strong>💡 레플릿 사용법:</strong> 레플릿에서 새 프로젝트를 만든 후 README.md 파일이나 새 파일을 생성하여 복사된 내용을 붙여넣으세요.
            </p>
          </div>

          {/* Guestbook Section */}
          <div 
            ref={guestbookRef}
            className={`mt-6 transition-all duration-200 rounded-lg relative ${
              highlightFeedback 
                ? 'bg-purple-50 dark:bg-purple-900/20 border-2 border-purple-300 dark:border-purple-600 p-4' 
                : 'bg-transparent'
            } ${
              blinkFeedback ? 'bg-purple-100 dark:bg-purple-800/40' : ''
            }`}
          >
            {(highlightFeedback || blinkFeedback) && (
              <ArrowDown className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-6 h-6 text-purple-500 animate-bounce" />
            )}
            <Guestbook />
          </div>
        </div>
        
        {/* Sticky Footer with Action Buttons */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-900 rounded-b-2xl px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="relative">
              <button
                onClick={openReplit}
                className={`bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base ${
                  showReplitGuide ? 'shadow-orange-400/50 shadow-lg ring-2 ring-orange-300 dark:ring-orange-500' : ''
                }`}
                data-testid="replit-button"
              >
                <ExternalLink className="w-4 h-4" />
                <span>레플릿으로 바로 가기</span>
              </button>
              {showReplitGuide && (
                <ChevronRight className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-500 animate-pulse" />
              )}
            </div>
            
            <div className="relative">
              <button
                onClick={copyToClipboard}
                className={`bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base ${
                  showCopyGuide ? 'shadow-purple-400/50 shadow-lg ring-2 ring-purple-300 dark:ring-purple-500' : ''
                }`}
                data-testid="copy-button"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '복사됨!' : '클립보드에 복사'}</span>
              </button>
              {showCopyGuide && (
                <ChevronRight className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-500 animate-pulse" />
              )}
            </div>
            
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
