import { X, Copy, Download, Check } from "lucide-react";
import { useState } from "react";

interface MarkdownModalProps {
  markdown: string;
  isOpen: boolean;
  onClose: () => void;
}

export function MarkdownModal({ markdown, isOpen, onClose }: MarkdownModalProps) {
  const [copied, setCopied] = useState(false);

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

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      data-testid="markdown-modal"
    >
      <div className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">생성된 마크다운</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
            data-testid="close-modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-4 mb-6">
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono">
            {markdown}
          </pre>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={copyToClipboard}
            className="bg-sunset-500 hover:bg-sunset-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
            data-testid="copy-button"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '복사됨!' : '클립보드에 복사'}</span>
          </button>
          
          <button
            onClick={downloadMarkdown}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
            data-testid="download-button"
          >
            <Download className="w-4 h-4" />
            <span>다운로드</span>
          </button>
        </div>
      </div>
    </div>
  );
}
