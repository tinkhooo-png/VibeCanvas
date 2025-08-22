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
    // 순수 HTML 기본 스타일만 사용 - 절대 실패할 수 없음
    return (
      <div 
        style={{
          width: '100%',
          height: '400px',
          marginBottom: '24px',
          backgroundColor: '#FF0000',
          border: '10px solid #000000',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div 
          style={{
            color: '#FFFFFF',
            fontSize: '120px',
            fontWeight: '900',
            textAlign: 'center',
            fontFamily: 'Arial, sans-serif'
          }}
        >
          TEST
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