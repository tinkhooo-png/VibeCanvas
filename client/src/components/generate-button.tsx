import { Wand2 } from "lucide-react";

interface GenerateButtonProps {
  isVisible: boolean;
  isComplete: boolean;
  currentProgress: number;
  totalCategories: number;
  onGenerate: () => void;
}

export function GenerateButton({ 
  isVisible, 
  isComplete, 
  currentProgress, 
  totalCategories, 
  onGenerate 
}: GenerateButtonProps) {
  return (
    <div 
      className={`fixed bottom-8 right-8 z-40 transition-all duration-500 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
      data-testid="generate-button-container"
    >
      <button
        onClick={onGenerate}
        disabled={!isComplete}
        className={`
          bg-gradient-to-r from-sunset-500 to-sunset-600 
          hover:from-sunset-600 hover:to-sunset-700 
          text-white px-6 py-4 rounded-full shadow-2xl 
          hover:shadow-sunset-500/25 transition-all duration-300 
          transform hover:scale-105 animate-glow 
          flex items-center space-x-3 text-lg font-semibold
          ${!isComplete ? 'opacity-75 cursor-not-allowed' : ''}
        `}
        data-testid="generate-button"
      >
        <Wand2 className="w-6 h-6" />
        <span>마크다운 생성하기</span>
        <div className="bg-white/20 rounded-full px-3 py-1 text-sm">
          {currentProgress}/{totalCategories}
        </div>
      </button>
    </div>
  );
}
