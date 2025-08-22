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
    // 극도로 단순한 텍스트만 사용 - 최대 가시성을 위해
    const getDisplayInfo = (optionId: string) => {
      const infoMap: Record<string, { text: string; bgColor: string; textColor: string }> = {
        // 극단적인 흑백 대비로 최대 가시성 확보
        // 1. 디자인 철학
        'zen-circle': { text: 'ZEN', bgColor: 'bg-black', textColor: 'text-white' },
        'tech-grid': { text: 'TECH', bgColor: 'bg-white', textColor: 'text-black' },
        'growing-plant': { text: 'GROW', bgColor: 'bg-black', textColor: 'text-white' },
        'luxury-text': { text: 'LUXE', bgColor: 'bg-white', textColor: 'text-black' },
        'bouncing-shapes': { text: 'PLAY', bgColor: 'bg-black', textColor: 'text-white' },
        'building-blocks': { text: 'BLOCK', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 2. 레이아웃 시스템
        'dashboard-animation': { text: 'DASH', bgColor: 'bg-black', textColor: 'text-white' },
        'magazine-grid': { text: 'GRID', bgColor: 'bg-white', textColor: 'text-black' },
        'scrolling-text': { text: 'SCROLL', bgColor: 'bg-black', textColor: 'text-white' },
        'grid-formation': { text: 'GRID', bgColor: 'bg-white', textColor: 'text-black' },
        'split-animation': { text: 'SPLIT', bgColor: 'bg-black', textColor: 'text-white' },
        'hero-expand': { text: 'HERO', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 3. 내비게이션 스타일
        'top-nav': { text: 'NAV', bgColor: 'bg-black', textColor: 'text-white' },
        'hamburger-slide': { text: 'MENU', bgColor: 'bg-white', textColor: 'text-black' },
        'mega-dropdown': { text: 'MEGA', bgColor: 'bg-black', textColor: 'text-white' },
        'sidebar-fixed': { text: 'SIDE', bgColor: 'bg-white', textColor: 'text-black' },
        'bottom-tabs': { text: 'TABS', bgColor: 'bg-black', textColor: 'text-white' },
        'dot-scroll': { text: 'DOTS', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 4. 컬러 시스템
        'color-variations': { text: 'COLOR', bgColor: 'bg-black', textColor: 'text-white' },
        'color-wheel': { text: 'WHEEL', bgColor: 'bg-white', textColor: 'text-black' },
        'split-colors': { text: 'SPLIT', bgColor: 'bg-black', textColor: 'text-white' },
        'soft-gradient': { text: 'SOFT', bgColor: 'bg-white', textColor: 'text-black' },
        'earthy-texture': { text: 'EARTH', bgColor: 'bg-black', textColor: 'text-white' },
        'contrast-text': { text: 'HIGH', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 5. 타이포그래피 시스템
        'typewriter': { text: 'TYPE', bgColor: 'bg-black', textColor: 'text-white' },
        'clean-text': { text: 'CLEAN', bgColor: 'bg-white', textColor: 'text-black' },
        'terminal-typing': { text: 'CODE', bgColor: 'bg-black', textColor: 'text-white' },
        'bold-expand': { text: 'BOLD', bgColor: 'bg-white', textColor: 'text-black' },
        'geometric-formation': { text: 'SHAPE', bgColor: 'bg-black', textColor: 'text-white' },
        'handwritten': { text: 'HAND', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 6. 공간 설계
        'dense-grid': { text: 'DENSE', bgColor: 'bg-black', textColor: 'text-white' },
        'spacious-layout': { text: 'SPACE', bgColor: 'bg-white', textColor: 'text-black' },
        'minimal-focus': { text: 'MINI', bgColor: 'bg-black', textColor: 'text-white' },
        'layered-depth': { text: 'LAYER', bgColor: 'bg-white', textColor: 'text-black' },
        'container-scroll': { text: 'SCROLL', bgColor: 'bg-black', textColor: 'text-white' },
        'edge-to-edge': { text: 'FULL', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 7. 컴포넌트 스타일
        'flat-click': { text: 'FLAT', bgColor: 'bg-black', textColor: 'text-white' },
        'material-ripple': { text: 'RIPPLE', bgColor: 'bg-white', textColor: 'text-black' },
        'glass-blur': { text: 'GLASS', bgColor: 'bg-black', textColor: 'text-white' },
        'soft-press': { text: 'SOFT', bgColor: 'bg-white', textColor: 'text-black' },
        'clay-inflate': { text: 'CLAY', bgColor: 'bg-black', textColor: 'text-white' },
        'rough-click': { text: 'ROUGH', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 8. 인터랙션 & 애니메이션
        'subtle-hover': { text: 'HOVER', bgColor: 'bg-black', textColor: 'text-white' },
        'scroll-reveal': { text: 'REVEAL', bgColor: 'bg-white', textColor: 'text-black' },
        'elastic-bounce': { text: 'BOUNCE', bgColor: 'bg-black', textColor: 'text-white' },
        'smooth-transition': { text: 'SMOOTH', bgColor: 'bg-white', textColor: 'text-black' },
        'detailed-feedback': { text: 'DETAIL', bgColor: 'bg-black', textColor: 'text-white' },
        '3d-exploration': { text: '3D', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 9. 성능 최적화
        'lightning-fast': { text: 'FAST', bgColor: 'bg-black', textColor: 'text-white' },
        'progressive-reveal': { text: 'LOAD', bgColor: 'bg-white', textColor: 'text-black' },
        'image-cascade': { text: 'IMAGE', bgColor: 'bg-black', textColor: 'text-white' },
        'mobile-optimize': { text: 'MOBILE', bgColor: 'bg-white', textColor: 'text-black' },
        'instant-load': { text: 'INSTANT', bgColor: 'bg-black', textColor: 'text-white' },
        'balanced-flow': { text: 'FLOW', bgColor: 'bg-white', textColor: 'text-black' },
        
        // 10. 반응형 전략
        'scale-down': { text: 'DOWN', bgColor: 'bg-black', textColor: 'text-white' },
        'scale-up': { text: 'UP', bgColor: 'bg-white', textColor: 'text-black' },
        'device-morph': { text: 'DEVICE', bgColor: 'bg-black', textColor: 'text-white' },
        'fluid-stretch': { text: 'FLUID', bgColor: 'bg-white', textColor: 'text-black' },
        'touch-friendly': { text: 'TOUCH', bgColor: 'bg-black', textColor: 'text-white' },
        'unified-experience': { text: 'UNITY', bgColor: 'bg-white', textColor: 'text-black' },
      };

      return infoMap[optionId] || { text: '?', bgColor: 'bg-gray-500', textColor: 'text-white' };
    };

    const info = getDisplayInfo(option.id);
    
    return (
      <div className={`h-48 mb-6 flex items-center justify-center ${info.bgColor} rounded-xl relative border-4 border-gray-900 dark:border-white`}>
        <div className={`text-8xl font-black ${info.textColor} drop-shadow-2xl`}>{info.text}</div>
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