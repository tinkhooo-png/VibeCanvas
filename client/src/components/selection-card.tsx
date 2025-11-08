import { 
  User, ShoppingCart, Users, Play, BarChart3, Gamepad2,
  Minus, Palette, Clock, Zap, Leaf, PenTool, Box, Crown,
  ArrowDown, FileText, Presentation, MousePointer,
  Navigation, Grid3x3, AlignJustify, Filter,
  Grid2x2, CreditCard, Monitor, AlignCenter,
  MousePointer2, Move, Sparkles, MinusCircle,
  Smartphone, MonitorSpeaker, Layers
} from "lucide-react";
import { motion } from "framer-motion";
import { DesignOption } from "@/data/design-options";

interface SelectionCardProps {
  option: DesignOption;
  category: string;
  isSelected: boolean;
  onSelect: (category: string, value: string, title: string, description: string) => void;
  onClearSelection: (category: string) => void;
}

export function SelectionCard({ option, category, isSelected, onSelect, onClearSelection }: SelectionCardProps) {
  const handleClick = () => {
    if (isSelected) {
      // If already selected, clear the selection
      onClearSelection(category);
    } else {
      // If not selected, make the selection
      onSelect(category, option.id, option.title, option.description);
    }
  };

  const getIconForMotionType = () => {
    const iconProps = { size: 24, className: "text-purple-600 dark:text-purple-400" };
    
    switch (option.id) {
      // 1. 핵심기능
      case "portfolio": return <User {...iconProps} />;
      case "store": return <ShoppingCart {...iconProps} />;
      case "community": return <Users {...iconProps} />;
      case "media": return <Play {...iconProps} />;
      case "survey": return <BarChart3 {...iconProps} />;
      case "play": return <Gamepad2 {...iconProps} />;
      
      // 2. 디자인 컨셉
      case "simple": return <Minus {...iconProps} />;
      case "colorful": return <Palette {...iconProps} />;
      case "retro": return <Clock {...iconProps} />;
      case "futuristic": return <Zap {...iconProps} />;
      case "organic": return <Leaf {...iconProps} />;
      case "drawing": return <PenTool {...iconProps} />;
      case "3d": return <Box {...iconProps} />;
      case "luxury": return <Crown {...iconProps} />;
      
      // 3. 사이트 구조
      case "scroll": return <ArrowDown {...iconProps} />;
      case "blog": return <FileText {...iconProps} />;
      case "slide": return <Presentation {...iconProps} />;
      case "interactive": return <MousePointer {...iconProps} />;
      
      // 4. 메뉴 스타일
      case "menu-bar": return <Navigation {...iconProps} />;
      case "bento-menu": return <Grid3x3 {...iconProps} />;
      case "hamburger-menu": return <AlignJustify {...iconProps} />;
      case "filter-menu": return <Filter {...iconProps} />;
      
      // 5. 레이아웃 시스템
      case "grid": return <Grid2x2 {...iconProps} />;
      case "card": return <CreditCard {...iconProps} />;
      case "fullscreen": return <Monitor {...iconProps} />;
      case "center": return <AlignCenter {...iconProps} />;
      
      // 6. 효과
      case "parallax": return <Move {...iconProps} />;
      case "interaction-button": return <MousePointer2 {...iconProps} />;
      case "smooth-transition": return <Sparkles {...iconProps} />;
      case "minimal": return <MinusCircle {...iconProps} />;
      
      // 7. 반응형 전략
      case "universal": return <Layers {...iconProps} />;
      case "mobile-first": return <Smartphone {...iconProps} />;
      case "desktop-first": return <MonitorSpeaker {...iconProps} />;
      
      default: return <User {...iconProps} />;
    }
  };

  return (
    <motion.div
      className={`
        group cursor-pointer bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg
        transition-all duration-300 border-2 overflow-hidden p-2.5 sm:p-3 md:p-4 h-28 sm:h-32 md:h-36 lg:h-40 w-full max-w-xs sm:max-w-sm
        ${isSelected 
          ? 'border-purple-400 ring-2 ring-purple-200 dark:ring-purple-800 scale-[1.02]' 
          : 'border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-600'
        }
      `}
      onClick={handleClick}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      data-testid={`selection-card-${option.id}`}
    >
      {/* Icon */}
      <motion.div
        className={`
          w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center mb-1 sm:mb-1.5 md:mb-2 transition-all duration-200
          ${isSelected 
            ? 'bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-800 dark:to-purple-700 border-2 border-purple-400' 
            : 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-purple-300'
          }
        `}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {getIconForMotionType()}
      </motion.div>
      
      {/* Content */}
      <div className="flex-1">
        <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-gray-900 dark:text-white mb-0.5 sm:mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2 leading-tight">
          {option.title}
        </h3>
        
        <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-600 dark:text-gray-300 mb-1 sm:mb-2 line-clamp-2 sm:line-clamp-3 leading-tight">
          {option.description}
        </p>
        
      </div>
      
      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          className="absolute top-2 right-2 w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center"
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </motion.div>
      )}
      
      {/* Deselect hint for selected cards */}
      {isSelected && (
        <motion.div
          className="absolute bottom-2 left-2 right-2 bg-purple-500/90 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-center"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 0, y: 0 }}
          whileHover={{ opacity: 1 }}
        >
          다시 클릭하여 취소
        </motion.div>
      )}
    </motion.div>
  );
}