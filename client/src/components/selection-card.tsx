import { 
  Circle, Grid3x3, Leaf, Crown, Sparkles, Building2,
  BarChart3, Grid2x2, Scroll, Grid, Split, Maximize2,
  Navigation, Menu, Layout, Palette, Activity,
  Type, Image, ArrowRight, Monitor, Smartphone,
  Users, ShoppingCart, Star, Shield, Zap,
  FileText, Briefcase, Heart, MessageCircle,
  TrendingUp, Globe, Settings, Calendar, Clock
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
    const iconProps = { size: 24, className: "text-sunset-600 dark:text-sunset-400" };
    
    switch (option.motionType) {
      // 1. 핵심 아이덴티티
      case "zen-circle": return <Circle {...iconProps} />;
      case "tech-grid": return <Grid3x3 {...iconProps} />;
      case "growing-plant": return <Leaf {...iconProps} />;
      case "luxury-text": return <Crown {...iconProps} />;
      case "bouncing-shapes": return <Sparkles {...iconProps} />;
      case "building-blocks": return <Building2 {...iconProps} />;
      
      // 2. 레이아웃 시스템
      case "dashboard-animation": return <BarChart3 {...iconProps} />;
      case "magazine-grid": return <Grid2x2 {...iconProps} />;
      case "scrolling-text": return <Scroll {...iconProps} />;
      case "grid-formation": return <Grid {...iconProps} />;
      case "split-animation": return <Split {...iconProps} />;
      case "hero-expand": return <Maximize2 {...iconProps} />;
      
      // 3. 내비게이션 스타일
      case "top-nav": return <Navigation {...iconProps} />;
      case "hamburger-slide": return <Menu {...iconProps} />;
      case "mega-dropdown": return <Layout {...iconProps} />;
      case "sidebar-fixed": return <Layout {...iconProps} />;
      case "bottom-tabs": return <Navigation {...iconProps} />;
      case "dot-scroll": return <ArrowRight {...iconProps} />;
      
      // 4. 컬러 시스템
      case "color-variations": return <Palette {...iconProps} />;
      case "color-wheel": return <Palette {...iconProps} />;
      case "split-colors": return <Palette {...iconProps} />;
      case "gradient-mesh": return <Palette {...iconProps} />;
      case "monochrome-accent": return <Palette {...iconProps} />;
      case "brand-colors": return <Palette {...iconProps} />;
      
      // 5. 타이포그래피
      case "font-mixing": return <Type {...iconProps} />;
      case "headline-focus": return <Type {...iconProps} />;
      case "minimalist-type": return <Type {...iconProps} />;
      case "playful-fonts": return <Type {...iconProps} />;
      case "reading-focus": return <Type {...iconProps} />;
      case "bold-statement": return <Type {...iconProps} />;
      
      // 6. 이미지 & 미디어
      case "hero-visuals": return <Image {...iconProps} />;
      case "grid-gallery": return <Image {...iconProps} />;
      case "video-background": return <Monitor {...iconProps} />;
      case "icon-language": return <Image {...iconProps} />;
      case "illustration-focus": return <Image {...iconProps} />;
      case "photography-driven": return <Image {...iconProps} />;
      
      // 7. 인터랙션 & 애니메이션
      case "hover-magic": return <Activity {...iconProps} />;
      case "scroll-reveal": return <Activity {...iconProps} />;
      case "micro-interactions": return <Activity {...iconProps} />;
      case "loading-delight": return <Activity {...iconProps} />;
      case "page-transitions": return <Activity {...iconProps} />;
      case "static-solid": return <Monitor {...iconProps} />;
      
      // 8. 반응형 & 디바이스
      case "mobile-first": return <Smartphone {...iconProps} />;
      case "desktop-optimized": return <Monitor {...iconProps} />;
      case "adaptive-layout": return <Monitor {...iconProps} />;
      case "touch-friendly": return <Smartphone {...iconProps} />;
      case "keyboard-shortcuts": return <Monitor {...iconProps} />;
      case "universal-design": return <Monitor {...iconProps} />;
      
      // 9. 목적 & 기능
      case "community-social": return <Users {...iconProps} />;
      case "ecommerce-sales": return <ShoppingCart {...iconProps} />;
      case "portfolio-showcase": return <Star {...iconProps} />;
      case "corporate-trust": return <Shield {...iconProps} />;
      case "startup-energy": return <Zap {...iconProps} />;
      case "content-publishing": return <FileText {...iconProps} />;
      
      // 10. 기타 & 트렌드
      case "neumorphism": return <Circle {...iconProps} />;
      case "glassmorphism": return <Circle {...iconProps} />;
      case "dark-mode": return <Monitor {...iconProps} />;
      case "brutalism": return <Building2 {...iconProps} />;
      case "retro-nostalgia": return <Heart {...iconProps} />;
      case "ai-integration": return <Zap {...iconProps} />;
      
      default: return <Circle {...iconProps} />;
    }
  };

  return (
    <motion.div
      className={`
        group cursor-pointer bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg
        transition-all duration-300 border-2 overflow-hidden p-3 sm:p-4 h-32 sm:h-36 lg:h-40 w-full max-w-xs sm:max-w-sm
        ${isSelected 
          ? 'border-sunset-400 ring-2 ring-sunset-200 dark:ring-sunset-800 scale-[1.02]' 
          : 'border-gray-200 dark:border-gray-600 hover:border-sunset-300 dark:hover:border-sunset-600'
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
          w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg flex items-center justify-center mb-1 sm:mb-2 transition-all duration-200
          ${isSelected 
            ? 'bg-gradient-to-br from-sunset-100 to-sunset-200 dark:from-sunset-800 dark:to-sunset-700 border-2 border-sunset-400' 
            : 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-sunset-300'
          }
        `}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {getIconForMotionType()}
      </motion.div>
      
      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white mb-1 group-hover:text-sunset-600 dark:group-hover:text-sunset-400 transition-colors line-clamp-2">
          {option.title}
        </h3>
        
        <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 mb-2 line-clamp-3">
          {option.description}
        </p>
        
      </div>
      
      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          className="absolute top-2 right-2 w-4 h-4 bg-sunset-500 rounded-full flex items-center justify-center"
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
          className="absolute bottom-2 left-2 right-2 bg-sunset-500/90 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-center"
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