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
        // 1. 디자인 철학
        'zen-circle': { text: 'ZEN', bgColor: 'bg-gray-900', textColor: 'text-white' },
        'tech-grid': { text: 'TECH', bgColor: 'bg-blue-600', textColor: 'text-white' },
        'growing-plant': { text: 'GROW', bgColor: 'bg-green-600', textColor: 'text-white' },
        'luxury-text': { text: 'LUXE', bgColor: 'bg-yellow-600', textColor: 'text-black' },
        'bouncing-shapes': { text: 'PLAY', bgColor: 'bg-pink-600', textColor: 'text-white' },
        'building-blocks': { text: 'BLOCK', bgColor: 'bg-blue-700', textColor: 'text-white' },
        
        // 2. 레이아웃 시스템
        'dashboard-animation': { text: 'DASH', bgColor: 'bg-orange-600', textColor: 'text-white' },
        'magazine-grid': { text: 'GRID', bgColor: 'bg-red-600', textColor: 'text-white' },
        'scrolling-text': { text: 'SCROLL', bgColor: 'bg-purple-600', textColor: 'text-white' },
        'grid-formation': { text: 'GRID', bgColor: 'bg-green-700', textColor: 'text-white' },
        'split-animation': { text: 'SPLIT', bgColor: 'bg-orange-700', textColor: 'text-white' },
        'hero-expand': { text: 'HERO', bgColor: 'bg-purple-700', textColor: 'text-white' },
        
        // 3. 내비게이션 스타일
        'top-nav': { text: 'NAV', bgColor: 'bg-indigo-600', textColor: 'text-white' },
        'hamburger-slide': { text: 'MENU', bgColor: 'bg-teal-600', textColor: 'text-white' },
        'mega-dropdown': { text: 'MEGA', bgColor: 'bg-cyan-600', textColor: 'text-white' },
        'sidebar-fixed': { text: 'SIDE', bgColor: 'bg-slate-600', textColor: 'text-white' },
        'bottom-tabs': { text: 'TABS', bgColor: 'bg-emerald-600', textColor: 'text-white' },
        'dot-scroll': { text: 'DOTS', bgColor: 'bg-amber-600', textColor: 'text-white' },
        
        // 4. 컬러 시스템
        'color-variations': { text: 'COLOR', bgColor: 'bg-gray-700', textColor: 'text-white' },
        'color-wheel': { text: 'WHEEL', bgColor: 'bg-rose-600', textColor: 'text-white' },
        'split-colors': { text: 'SPLIT', bgColor: 'bg-violet-600', textColor: 'text-white' },
        'soft-gradient': { text: 'SOFT', bgColor: 'bg-pink-600', textColor: 'text-white' },
        'earthy-texture': { text: 'EARTH', bgColor: 'bg-amber-700', textColor: 'text-white' },
        'contrast-text': { text: 'HIGH', bgColor: 'bg-black', textColor: 'text-white' },
        
        // 5. 타이포그래피 시스템
        'typewriter': { text: 'TYPE', bgColor: 'bg-emerald-700', textColor: 'text-white' },
        'clean-text': { text: 'CLEAN', bgColor: 'bg-blue-800', textColor: 'text-white' },
        'terminal-typing': { text: 'CODE', bgColor: 'bg-gray-900', textColor: 'text-green-400' },
        'bold-expand': { text: 'BOLD', bgColor: 'bg-red-700', textColor: 'text-white' },
        'geometric-formation': { text: 'SHAPE', bgColor: 'bg-orange-700', textColor: 'text-white' },
        'handwritten': { text: 'HAND', bgColor: 'bg-purple-800', textColor: 'text-white' },
        
        // 6. 공간 설계
        'dense-grid': { text: 'DENSE', bgColor: 'bg-stone-700', textColor: 'text-white' },
        'spacious-layout': { text: 'SPACE', bgColor: 'bg-sky-700', textColor: 'text-white' },
        'minimal-focus': { text: 'MINI', bgColor: 'bg-gray-800', textColor: 'text-white' },
        'layered-depth': { text: 'LAYER', bgColor: 'bg-zinc-700', textColor: 'text-white' },
        'container-scroll': { text: 'SCROLL', bgColor: 'bg-neutral-700', textColor: 'text-white' },
        'edge-to-edge': { text: 'FULL', bgColor: 'bg-gradient-to-r from-red-600 to-purple-600', textColor: 'text-white' },
        
        // 7. 컴포넌트 스타일
        'flat-click': { text: 'FLAT', bgColor: 'bg-orange-800', textColor: 'text-white' },
        'material-ripple': { text: 'RIPPLE', bgColor: 'bg-blue-900', textColor: 'text-white' },
        'glass-blur': { text: 'GLASS', bgColor: 'bg-cyan-800', textColor: 'text-white' },
        'soft-press': { text: 'SOFT', bgColor: 'bg-gray-600', textColor: 'text-white' },
        'clay-inflate': { text: 'CLAY', bgColor: 'bg-pink-700', textColor: 'text-white' },
        'rough-click': { text: 'ROUGH', bgColor: 'bg-red-800', textColor: 'text-white' },
        
        // 8. 인터랙션 & 애니메이션
        'subtle-hover': { text: 'HOVER', bgColor: 'bg-gray-700', textColor: 'text-white' },
        'scroll-reveal': { text: 'REVEAL', bgColor: 'bg-indigo-700', textColor: 'text-white' },
        'elastic-bounce': { text: 'BOUNCE', bgColor: 'bg-purple-700', textColor: 'text-white' },
        'smooth-transition': { text: 'SMOOTH', bgColor: 'bg-green-700', textColor: 'text-white' },
        'detailed-feedback': { text: 'DETAIL', bgColor: 'bg-orange-700', textColor: 'text-white' },
        '3d-exploration': { text: '3D', bgColor: 'bg-purple-800', textColor: 'text-white' },
        
        // 9. 성능 최적화
        'lightning-fast': { text: 'FAST', bgColor: 'bg-yellow-600', textColor: 'text-black' },
        'progressive-reveal': { text: 'LOAD', bgColor: 'bg-blue-700', textColor: 'text-white' },
        'image-cascade': { text: 'IMAGE', bgColor: 'bg-pink-700', textColor: 'text-white' },
        'mobile-optimize': { text: 'MOBILE', bgColor: 'bg-green-700', textColor: 'text-white' },
        'instant-load': { text: 'INSTANT', bgColor: 'bg-emerald-700', textColor: 'text-white' },
        'balanced-flow': { text: 'FLOW', bgColor: 'bg-indigo-700', textColor: 'text-white' },
        
        // 10. 반응형 전략
        'scale-down': { text: 'DOWN', bgColor: 'bg-blue-800', textColor: 'text-white' },
        'scale-up': { text: 'UP', bgColor: 'bg-green-800', textColor: 'text-white' },
        'device-morph': { text: 'DEVICE', bgColor: 'bg-purple-800', textColor: 'text-white' },
        'fluid-stretch': { text: 'FLUID', bgColor: 'bg-cyan-700', textColor: 'text-white' },
        'touch-friendly': { text: 'TOUCH', bgColor: 'bg-orange-700', textColor: 'text-white' },
        'unified-experience': { text: 'UNITY', bgColor: 'bg-indigo-800', textColor: 'text-white' },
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