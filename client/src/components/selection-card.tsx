import { Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import { DesignOption } from "@/data/design-options";

interface SelectionCardProps {
  option: DesignOption;
  category: string;
  isSelected: boolean;
  onSelect: (category: string, value: string, title: string, description: string) => void;
}

export function SelectionCard({ option, category, isSelected, onSelect }: SelectionCardProps) {
  const handleClick = () => {
    onSelect(category, option.id, option.title, option.description);
  };

  const renderMotionGraphic = () => {
    // 극도로 단순한 텍스트 기반 인포그래픽 - 최대 가시성
    const textBg = "bg-gray-900 dark:bg-white";
    const textColor = "text-white dark:text-gray-900";
    const accentBg = "bg-sunset-500";
    
    switch (option.motionType) {
      // 1. 핵심 아이덴티티
      case "zen-circle":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative`}>
            <div className={`text-6xl font-black ${textColor}`}>ZEN</div>
          </div>
        );

      case "tech-grid":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-blue-600 rounded-xl relative">
            <div className="text-6xl font-black text-white">TECH</div>
          </div>
        );

      case "growing-plant":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-green-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">GROW</div>
          </div>
        );

      case "luxury-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-yellow-600 rounded-xl relative">
            <div className="text-5xl font-black text-black">LUXE</div>
          </div>
        );

      case "bouncing-shapes":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-pink-600 rounded-xl relative">
            <div className="text-6xl font-black text-white">PLAY</div>
          </div>
        );

      case "building-blocks":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-blue-700 rounded-xl relative">
            <div className="text-4xl font-black text-white">BLOCKS</div>
          </div>
        );

      // 2. 레이아웃 시스템
      case "dashboard-animation":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-orange-600 rounded-xl relative">
            <div className="text-4xl font-black text-white">DASH</div>
          </div>
        );

      case "magazine-grid":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-red-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">GRID</div>
          </div>
        );

      case "scrolling-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-purple-600 rounded-xl relative">
            <div className="text-4xl font-black text-white">SCROLL</div>
          </div>
        );

      case "grid-formation":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-green-700 rounded-xl relative">
            <div className="text-5xl font-black text-white">GRID</div>
          </div>
        );

      case "split-animation":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-orange-700 rounded-xl relative">
            <div className="text-5xl font-black text-white">SPLIT</div>
          </div>
        );

      case "hero-expand":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-purple-700 rounded-xl relative">
            <div className="text-5xl font-black text-white">HERO</div>
          </div>
        );

      // 3. 내비게이션 스타일
      case "top-nav":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-indigo-600 rounded-xl relative">
            <div className="text-6xl font-black text-white">NAV</div>
          </div>
        );

      case "hamburger-slide":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-teal-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">MENU</div>
          </div>
        );

      case "mega-dropdown":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-cyan-600 rounded-xl relative">
            <div className="text-4xl font-black text-white">MEGA</div>
          </div>
        );

      case "sidebar-fixed":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-slate-600 rounded-xl relative">
            <div className="text-4xl font-black text-white">SIDE</div>
          </div>
        );

      case "bottom-tabs":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-emerald-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">TABS</div>
          </div>
        );

      case "dot-scroll":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-amber-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">DOT</div>
          </div>
        );

      // 4. 컬러 시스템
      case "color-variations":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-700 rounded-xl relative">
            <div className="text-4xl font-black text-white">COLOR</div>
          </div>
        );

      case "color-wheel":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-rose-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">WHEEL</div>
          </div>
        );

      case "split-colors":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-violet-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">SPLIT</div>
          </div>
        );

      case "soft-gradient":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-pink-600 rounded-xl relative">
            <div className="text-5xl font-black text-white">SOFT</div>
          </div>
        );

      case "earthy-texture":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-amber-700 rounded-xl relative">
            <div className="text-5xl font-black text-white">EARTH</div>
          </div>
        );

      case "contrast-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-black rounded-xl relative">
            <div className="text-4xl font-black text-white">HIGH</div>
          </div>
        );

      // 5. 타이포그래피 시스템  
      case "typewriter":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-emerald-700 rounded-xl relative">
            <div className="text-4xl font-black text-white">TYPE</div>
          </div>
        );

      case "clean-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-blue-800 rounded-xl relative">
            <div className="text-5xl font-black text-white">CLEAN</div>
          </div>
        );

      case "terminal-typing":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-900 rounded-xl relative">
            <div className="text-4xl font-black text-green-400">CODE</div>
          </div>
        );

      case "bold-expand":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-red-700 rounded-xl relative">
            <div className="text-6xl font-black text-white">BOLD</div>
          </div>
        );

      case "geometric-formation":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-orange-700 rounded-xl relative">
            <div className="text-4xl font-black text-white">SHAPE</div>
          </div>
        );

      case "handwritten":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-purple-800 rounded-xl relative">
            <div className="text-4xl font-black text-white">HAND</div>
          </div>
        );

      // 6. 공간 설계
      case "dense-grid":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-stone-700 rounded-xl relative">
            <div className="text-5xl font-black text-white">DENSE</div>
          </div>
        );

      case "spacious-layout":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-sky-700 rounded-xl relative">
            <div className="text-4xl font-black text-white">SPACE</div>
          </div>
        );

      case "minimal-focus":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-800 rounded-xl relative">
            <div className="text-5xl font-black text-white">MINI</div>
          </div>
        );

      case "layered-depth":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-zinc-700 rounded-xl relative">
            <div className="text-5xl font-black text-white">LAYER</div>
          </div>
        );

      case "container-scroll":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-neutral-700 rounded-xl relative">
            <div className="text-4xl font-black text-white">SCROLL</div>
          </div>
        );

      case "edge-to-edge":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gradient-to-r from-red-600 to-purple-600 rounded-xl relative">
            <div className="text-6xl font-black text-white">FULL</div>
          </div>
        );

      // 7. 컴포넌트 스타일
      case "flat-click":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-orange-800 rounded-xl relative">
            <div className="text-6xl font-black text-white">FLAT</div>
          </div>
        );

      case "material-ripple":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-medium shadow-lg relative overflow-hidden"
              whileHover={{ boxShadow: "0 8px 25px -8px rgba(59, 130, 246, 0.5)" }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-white rounded-lg"
                initial={{ scale: 0, opacity: 0.3 }}
                whileHover={{ scale: 4, opacity: 0 }}
                transition={{ duration: 0.6 }}
              />
              Material
            </motion.div>
          </div>
        );

      case "glass-blur":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg flex items-center justify-center text-gray-700 text-sm font-medium"
              whileHover={{ 
                backgroundColor: "rgba(255, 255, 255, 0.3)",
                borderColor: "rgba(255, 255, 255, 0.5)"
              }}
              transition={{ duration: 0.3 }}
            >
              Glass
            </motion.div>
          </div>
        );

      case "soft-press":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-200 rounded-xl relative overflow-hidden">
            <motion.div
              className="w-16 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-gray-600 text-sm font-medium"
              style={{
                boxShadow: "6px 6px 12px #bebebe, -6px -6px 12px #ffffff"
              }}
              whileHover={{
                boxShadow: "inset 6px 6px 12px #bebebe, inset -6px -6px 12px #ffffff"
              }}
              transition={{ duration: 0.2 }}
            >
              Soft
            </motion.div>
          </div>
        );

      case "clay-inflate":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center text-white text-sm font-bold shadow-lg"
              initial={{ borderRadius: "16px" }}
              whileHover={{ 
                borderRadius: "24px",
                scale: 1.1,
                boxShadow: "0 10px 25px -5px rgba(236, 72, 153, 0.3)"
              }}
              transition={{ duration: 0.3 }}
            >
              Clay
            </motion.div>
          </div>
        );

      case "rough-click":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-red-600 flex items-center justify-center text-white text-sm font-black relative"
              style={{
                clipPath: "polygon(5% 0%, 95% 2%, 98% 95%, 2% 100%)"
              }}
              whileHover={{ backgroundColor: "#dc2626" }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.1 }}
            >
              BRUTAL
            </motion.div>
          </div>
        );

      // 8. 인터랙션 & 애니메이션
      case "subtle-hover":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-white border border-gray-300 rounded-lg flex items-center justify-center text-gray-600 text-sm"
              whileHover={{ 
                borderColor: "#f97316",
                boxShadow: "0 0 0 1px #f97316"
              }}
              transition={{ duration: 0.2 }}
            >
              Hover
            </motion.div>
          </div>
        );

      case "scroll-reveal":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="flex flex-col space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-16 h-2 bg-sunset-400 rounded"
                  initial={{ opacity: 0, x: -20 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                />
              ))}
            </div>
          </div>
        );

      case "elastic-bounce":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"
              whileHover={{ 
                scale: 1.2,
                rotate: 360
              }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 10
              }}
            />
          </div>
        );

      case "smooth-transition":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg"
              whileHover={{
                background: "linear-gradient(to right, #3b82f6, #10b981)"
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </div>
        );

      case "detailed-feedback":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="relative">
              <motion.div
                className="w-12 h-12 bg-sunset-500 rounded-full flex items-center justify-center text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                ✓
              </motion.div>
              <motion.div
                className="absolute -inset-2 border-2 border-sunset-300 rounded-full"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        );

      case "3d-exploration":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 rounded-lg"
              initial={{ rotateX: 0, rotateY: 0 }}
              whileHover={{ 
                rotateX: 15,
                rotateY: 15,
                scale: 1.1
              }}
              transition={{ duration: 0.5 }}
              style={{ transformStyle: "preserve-3d" }}
            />
          </div>
        );

      // 9. 성능 최적화
      case "lightning-fast":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="text-3xl"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              ⚡
            </motion.div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ 
                duration: 1,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
            />
          </div>
        );

      case "progressive-reveal":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="flex space-x-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-8 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-full"
                  initial={{ height: "8px" }}
                  whileHover={{ height: "32px" }}
                  transition={{ 
                    delay: i * 0.1,
                    duration: 0.3,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>
          </div>
        );

      case "image-cascade":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-6 h-4 bg-gradient-to-br from-pink-400 to-purple-500 rounded"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: i * 0.1,
                    duration: 0.4
                  }}
                />
              ))}
            </div>
          </div>
        );

      case "mobile-optimize":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-8 h-16 bg-white border-2 border-gray-300 rounded-lg flex flex-col"
              whileHover={{ scale: 1.1 }}
            >
              <div className="flex-1 bg-gradient-to-b from-sunset-400 to-sunset-500 m-1 rounded" />
              <motion.div
                className="h-2 bg-gray-300 mx-1 mb-1 rounded"
                whileHover={{ backgroundColor: "#f97316" }}
              />
            </motion.div>
          </div>
        );

      case "instant-load":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-2 bg-gray-300 rounded-full overflow-hidden"
              whileHover={{ height: "8px" }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          </div>
        );

      case "balanced-flow":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="flex items-center space-x-2">
              <motion.div
                className="w-4 h-4 bg-blue-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <motion.div
                className="w-4 h-4 bg-green-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
              />
              <motion.div
                className="w-4 h-4 bg-purple-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
              />
            </div>
          </div>
        );

      // 10. 반응형 전략
      case "scale-down":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="flex items-center space-x-2">
              <motion.div
                className="w-12 h-8 bg-blue-500 rounded border-2 border-gray-300"
                whileHover={{ width: "32px", height: "24px" }}
                transition={{ duration: 0.5 }}
              />
              <span className="text-xs text-gray-500">→</span>
              <motion.div
                className="w-6 h-4 bg-blue-500 rounded border border-gray-300"
                whileHover={{ width: "8px", height: "6px" }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        );

      case "scale-up":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="flex items-center space-x-2">
              <motion.div
                className="w-6 h-4 bg-green-500 rounded border border-gray-300"
                whileHover={{ width: "12px", height: "8px" }}
                transition={{ duration: 0.5 }}
              />
              <span className="text-xs text-gray-500">→</span>
              <motion.div
                className="w-12 h-8 bg-green-500 rounded border-2 border-gray-300"
                whileHover={{ width: "16px", height: "12px" }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        );

      case "device-morph":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="bg-purple-500 border-2 border-gray-300 flex items-center justify-center text-white text-xs font-bold"
              initial={{ width: "48px", height: "32px", borderRadius: "8px" }}
              whileHover={{ width: "24px", height: "40px", borderRadius: "12px" }}
              transition={{ duration: 0.5 }}
            >
              📱
            </motion.div>
          </div>
        );

      case "fluid-stretch":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg"
              initial={{ width: "32px" }}
              whileHover={{ width: "64px" }}
              transition={{ 
                duration: 0.8,
                ease: "easeInOut"
              }}
            />
          </div>
        );

      case "touch-friendly":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center text-white text-lg"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              👆
            </motion.div>
          </div>
        );

      case "unified-experience":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <div className="flex items-center space-x-1">
              {[
                { width: "w-8", height: "h-12", icon: "💻" },
                { width: "w-4", height: "h-6", icon: "📱" },
                { width: "w-6", height: "h-4", icon: "⌚" }
              ].map((device, i) => (
                <motion.div
                  key={i}
                  className={`${device.width} ${device.height} bg-gradient-to-br from-indigo-400 to-purple-500 rounded-md flex items-center justify-center text-xs`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {device.icon}
                </motion.div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${textBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-sunset-500 to-gold-500 rounded-full flex items-center justify-center text-white font-bold"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              ?
            </motion.div>
          </div>
        );
    }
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
