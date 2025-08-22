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
    // 극도로 강렬하고 명확한 색상 - 절대 놓칠 수 없는 가시성
    const getRandomBrightColor = () => {
      const colors = [
        '#FF0000', // 빨강
        '#00FF00', // 초록
        '#0000FF', // 파랑
        '#FF00FF', // 마젠타
        '#FFFF00', // 노랑
        '#00FFFF', // 시안
        '#FF6600', // 주황
        '#9900FF'  // 보라
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    };

    const bgColor = getRandomBrightColor();
    const textColor = '#FFFFFF';

    return (
      <div 
        className="mb-6 flex items-center justify-center relative"
        style={{
          height: '300px',
          backgroundColor: bgColor,
          border: '10px solid #000000',
          borderRadius: '16px'
        }}
      >
        <div 
          className="font-black text-center leading-none select-none"
          style={{
            fontSize: '5rem',
            color: textColor,
            textShadow: '8px 8px 16px rgba(0, 0, 0, 0.8)',
            letterSpacing: '4px'
          }}
        >
          {option.title.slice(0, 3).toUpperCase()}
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