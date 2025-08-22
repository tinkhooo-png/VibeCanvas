import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import type { DesignOption } from '../data/design-options';

interface SelectionCardProps {
  option: DesignOption;
  isSelected: boolean;
  onSelect: (optionId: string) => void;
}

export function SelectionCard({ option, isSelected, onSelect }: SelectionCardProps) {
  const handleClick = () => {
    onSelect(option.id);
  };

  const renderMotionGraphic = () => {
    // 가장 기본적이고 확실한 방법 - 절대 안보일 수 없음
    return (
      <div className="w-full h-80 mb-6 bg-red-600 border-8 border-black rounded-2xl flex items-center justify-center">
        <div className="text-white text-8xl font-black tracking-widest animate-pulse">
          ★★★
        </div>
      </div>
    );
  };

  return (
    <motion.div
      className="selection-card group cursor-pointer"
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={handleClick}
      data-testid={`selection-card-${option.id}`}
    >
      <div
        className={`
          bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl 
          transition-all duration-300 border-4
          ${isSelected 
            ? 'border-sunset-500 bg-sunset-50 dark:bg-sunset-900/30 transform -translate-y-2 scale-105' 
            : 'border-transparent hover:border-sunset-200 dark:hover:border-sunset-600'
          }
        `}
      >
        {renderMotionGraphic()}
        
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">{option.title}</h3>
        <p className="text-gray-600 dark:text-white mb-4">{option.description}</p>
        
        <div className="text-sm text-sunset-600 dark:text-orange-400 bg-sunset-50 dark:bg-sunset-900/20 rounded-lg p-2">
          <div className="flex items-start space-x-2">
            <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span className="font-bold">추천: {option.recommendation}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}