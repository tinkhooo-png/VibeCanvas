import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useSelection } from "@/hooks/use-selection";
import { useLocation } from "wouter";
import { useState } from "react";
import { designCategories } from "@/data/design-options";

interface SelectionStatusPanelProps {
  className?: string;
}

export function SelectionStatusPanel({ className = "" }: SelectionStatusPanelProps) {
  const { selections, getProgress, totalCategories } = useSelection();
  const [, setLocation] = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);

  const progress = getProgress();
  const progressPercentage = (progress / totalCategories) * 100;

  const handleChipClick = (categoryId: string) => {
    setLocation(`/wizard/${categoryId}`);
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div
      className={`fixed bottom-4 right-4 z-50 ${className}`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      data-testid="selection-status-panel"
    >
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Header with toggle */}
        <motion.button
          onClick={toggleExpanded}
          className="w-full px-3 py-2 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-testid="toggle-status-panel"
        >
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-sunset-500 to-gold-400" />
            <span className="text-xs font-medium text-gray-700 dark:text-white">
              {progress}/{totalCategories}
            </span>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-3 h-3 text-gray-500 dark:text-white" />
          </motion.div>
        </motion.button>

        {/* Progress bar */}
        <div className="px-3 pb-2">
          <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-1">
            <motion.div
              className="h-1 bg-gradient-to-r from-sunset-500 to-gold-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Expandable chips section */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-gray-200 dark:border-gray-600"
            >
              <div className="p-3">
                <div className="grid grid-cols-5 gap-1 max-w-40">
                  {designCategories.map((category) => {
                    const selection = selections[category.id];
                    const isSelected = !!selection;
                    
                    return (
                      <motion.button
                        key={category.id}
                        onClick={() => handleChipClick(category.id)}
                        className={`
                          w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-all duration-200
                          ${isSelected 
                            ? 'bg-sunset-500 text-white shadow-md' 
                            : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-500'
                          }
                        `}
                        whileHover={{ 
                          scale: 1.1,
                          boxShadow: isSelected ? "0 4px 12px rgba(0,0,0,0.15)" : "0 2px 8px rgba(0,0,0,0.1)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        title={isSelected ? `${category.id}. ${selection.title}` : `${category.id}. 선택 대기`}
                        aria-label={isSelected ? `카테고리 ${category.id} ${selection.title} 선택됨. 클릭하여 수정` : `카테고리 ${category.id} 선택하러 가기`}
                        data-testid={`status-chip-${category.id}`}
                      >
                        {category.id}
                      </motion.button>
                    );
                  })}
                </div>
                
                {/* Complete indicator */}
                {progress === totalCategories && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-xs text-center text-green-600 dark:text-green-400 font-medium"
                    data-testid="completion-indicator"
                  >
                    ✨ 완료!
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile compact version */}
      <div className="md:hidden absolute top-0 right-0 transform translate-x-full">
        <motion.div
          className="ml-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-md border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          data-testid="mobile-status-indicator"
        >
          <div className="flex items-center space-x-1">
            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-sunset-500 to-gold-400" />
            <span className="text-xs font-medium text-gray-700 dark:text-white">
              {progress}/{totalCategories}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}