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
    // 초간단하고 극도로 선명한 인포그래픽 - 큰 아이콘 중심
    const iconBg = "bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-700";
    const iconBorder = "border-4 border-sunset-600 dark:border-sunset-400";
    const iconShadow = "shadow-2xl";
    
    switch (option.motionType) {
      // 1. 핵심 아이덴티티
      case "zen-circle":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-sunset-500 rounded-full flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">○</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-sunset-500 rounded-full"></div>
              </div>
            </div>
          </div>
        );

      case "tech-grid":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-900 rounded-2xl border-4 border-cyan-400 shadow-2xl relative">
            <div className="w-24 h-24 bg-cyan-400 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-gray-900">#</div>
              <div className="absolute top-1 right-1 w-3 h-3 bg-white rounded-sm"></div>
              <div className="absolute bottom-1 left-1 w-3 h-3 bg-white rounded-sm"></div>
            </div>
          </div>
        );

      case "growing-plant":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-green-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">🌱</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              </div>
            </div>
          </div>
        );

      case "luxury-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-black rounded-2xl border-4 border-yellow-400 shadow-2xl relative">
            <div className="w-24 h-24 bg-yellow-400 rounded-lg flex items-center justify-center relative">
              <div className="text-3xl font-black text-black">💎</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              </div>
            </div>
          </div>
        );

      case "bouncing-shapes":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-pink-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">🎨</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-blue-400 rounded-full"></div>
            </div>
          </div>
        );

      case "building-blocks":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-blue-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">🧱</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-sm border-2 border-blue-300"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-white rounded-sm border-2 border-blue-300"></div>
            </div>
          </div>
        );

      // 2. 레이아웃 시스템
      case "dashboard-animation":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-sunset-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">📊</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-sunset-500 rounded-full"></div>
              </div>
            </div>
          </div>
        );

      case "magazine-grid":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-red-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">📰</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-sm"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-blue-400 rounded-sm"></div>
            </div>
          </div>
        );

      case "scrolling-text":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-purple-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">📜</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <div className="text-xs font-black text-purple-500">↓</div>
              </div>
            </div>
          </div>
        );

      case "grid-formation":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-green-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">⬜</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-sm border-2 border-green-300"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-white rounded-sm border-2 border-green-300"></div>
            </div>
          </div>
        );

      case "split-animation":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-orange-500 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">↗️</div>
              <div className="absolute top-0 right-0 w-12 h-12 bg-blue-500 rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-red-500 rounded-bl-lg"></div>
            </div>
          </div>
        );

      case "hero-expand":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-2xl ${iconBorder} ${iconShadow} relative`}>
            <div className="w-24 h-24 bg-purple-600 rounded-lg flex items-center justify-center relative">
              <div className="text-4xl font-black text-white">⭐</div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full"></div>
            </div>
          </div>
        );

      // 3. 내비게이션 스타일
      case "top-nav":
        return (
          <div className={`h-32 mb-6 flex flex-col ${iconBg} rounded-xl relative overflow-hidden p-4`}>
            <motion.div
              className="w-full h-2 bg-gradient-to-r from-sunset-400 to-sunset-500 rounded-full mb-2"
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.5 }}
            />
            <div className="flex space-x-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-1 bg-gray-300 rounded"
                  initial={{ opacity: 0.3 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                />
              ))}
            </div>
          </div>
        );

      case "hamburger-slide":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="relative">
              <motion.div className="space-y-1">
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-6 h-0.5 bg-sunset-500 rounded"
                    initial={{ rotate: 0, y: 0 }}
                    whileHover={{ 
                      rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                      y: i === 0 ? 6 : i === 2 ? -6 : 0,
                      opacity: i === 1 ? 0 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </motion.div>
              <motion.div
                className="absolute -right-8 top-0 w-16 h-16 bg-white border-2 border-gray-200 rounded-lg shadow-lg"
                initial={{ x: 20, opacity: 0 }}
                whileHover={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        );

      case "mega-dropdown":
        return (
          <div className={`h-32 mb-6 flex flex-col ${iconBg} rounded-xl relative overflow-hidden p-2`}>
            <div className="flex space-x-1 mb-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-1 bg-sunset-400 rounded"
                  whileHover={{ height: "4px" }}
                  transition={{ duration: 0.2 }}
                />
              ))}
            </div>
            <motion.div
              className="w-full h-16 bg-white border border-gray-200 rounded-md shadow-sm grid grid-cols-3 gap-1 p-1"
              initial={{ height: 0, opacity: 0 }}
              whileHover={{ height: "64px", opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-gray-100 rounded-sm" />
              ))}
            </motion.div>
          </div>
        );

      case "sidebar-fixed":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="flex w-20 h-16 border-2 border-gray-300 rounded-lg overflow-hidden">
              <motion.div
                className="w-6 bg-gradient-to-b from-sunset-400 to-sunset-500 flex flex-col space-y-1 p-1"
                initial={{ x: -24 }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              >
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="w-full h-1 bg-white/50 rounded" />
                ))}
              </motion.div>
              <div className="flex-1 bg-gray-50" />
            </div>
          </div>
        );

      case "bottom-tabs":
        return (
          <div className={`h-32 mb-6 flex flex-col justify-end ${iconBg} rounded-xl relative overflow-hidden p-4`}>
            <motion.div
              className="w-full h-3 bg-gradient-to-r from-sunset-400 to-sunset-500 rounded-t-lg flex justify-around items-center"
              initial={{ y: 12 }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1 bg-white rounded-full"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.2 }}
                />
              ))}
            </motion.div>
          </div>
        );

      case "dot-scroll":
        return (
          <div className={`h-32 mb-6 flex items-center justify-end ${iconBg} rounded-xl relative overflow-hidden pr-4`}>
            <div className="flex flex-col space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-2 h-2 rounded-full ${i === 2 ? 'bg-sunset-500' : 'bg-gray-300'}`}
                  initial={{ scale: i === 2 ? 1 : 0.5 }}
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.2 }}
                />
              ))}
            </div>
          </div>
        );

      // 4. 컬러 시스템
      case "color-variations":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden border-2 border-gray-600`}>
            <div className="flex space-x-3">
              {[
                { color: 'bg-gray-900', shadow: 'shadow-gray-700' },
                { color: 'bg-gray-700', shadow: 'shadow-gray-500' },
                { color: 'bg-gray-500', shadow: 'shadow-gray-300' },
                { color: 'bg-gray-300', shadow: 'shadow-gray-100' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className={`w-6 h-20 ${item.color} ${item.shadow} rounded-full border-2 border-white`}
                  initial={{ height: "20px", y: 20 }}
                  whileHover={{ height: "80px", y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4, type: "spring" }}
                />
              ))}
            </div>
            <motion.div
              className="absolute top-2 left-2 text-xs font-bold text-gray-600 dark:text-gray-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              COLOR
            </motion.div>
          </div>
        );

      case "color-wheel":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden border-2 border-rainbow-500`}>
            <div className="relative w-20 h-20">
              <motion.div
                className="absolute inset-0 w-20 h-20 border-4 border-gray-300 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              {[
                { color: 'bg-red-500', rotation: 0, shadow: 'shadow-red-300' },
                { color: 'bg-blue-500', rotation: 72, shadow: 'shadow-blue-300' },
                { color: 'bg-green-500', rotation: 144, shadow: 'shadow-green-300' },
                { color: 'bg-yellow-500', rotation: 216, shadow: 'shadow-yellow-300' },
                { color: 'bg-purple-500', rotation: 288, shadow: 'shadow-purple-300' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-8 h-8 ${item.color} ${item.shadow} rounded-full border-2 border-white`}
                  style={{
                    top: '50%',
                    left: '50%',
                    transformOrigin: '16px 16px',
                  }}
                  initial={{ rotate: item.rotation, x: -16, y: -16, scale: 0.8 }}
                  whileHover={{ rotate: item.rotation + 720, scale: 1.3 }}
                  animate={{ rotate: item.rotation + 360 }}
                  transition={{ 
                    rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                    scale: { duration: 0.3 }
                  }}
                />
              ))}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-4 h-4 bg-white rounded-full border-2 border-gray-400 shadow-lg" />
              </motion.div>
            </div>
          </div>
        );

      case "split-colors":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="w-20 h-16 rounded-lg overflow-hidden flex">
              <motion.div
                className="flex-1 bg-gradient-to-br from-orange-400 to-red-500"
                initial={{ x: "50%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="flex-1 bg-gradient-to-br from-blue-400 to-cyan-500"
                initial={{ x: "-50%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        );

      case "soft-gradient":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-20 h-16 rounded-lg bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200"
              initial={{ scale: 0.8, rotate: -5 }}
              whileHover={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="w-full h-full rounded-lg bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </div>
        );

      case "earthy-texture":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="flex space-x-1">
              {['bg-amber-800', 'bg-yellow-700', 'bg-orange-600', 'bg-red-700'].map((color, i) => (
                <motion.div
                  key={i}
                  className={`w-3 h-12 ${color} rounded-t-full`}
                  initial={{ height: "24px", opacity: 0.6 }}
                  whileHover={{ height: "48px", opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                />
              ))}
            </div>
          </div>
        );

      case "contrast-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-black rounded-xl relative overflow-hidden">
            <motion.div
              className="text-white font-bold text-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ opacity: 1, scale: 1.2 }}
              transition={{ duration: 0.4 }}
            >
              ABC
            </motion.div>
            <motion.div
              className="absolute inset-0 border-4 border-white"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            />
          </div>
        );

      // 5. 타이포그래피 시스템  
      case "typewriter":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="font-serif text-2xl text-sunset-600"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              {'Serif'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.1 }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </div>
        );

      case "clean-text":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="font-sans text-2xl font-medium text-sunset-600"
              initial={{ letterSpacing: '0.2em', opacity: 0.5 }}
              whileHover={{ letterSpacing: '0em', opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              Sans
            </motion.div>
          </div>
        );

      case "terminal-typing":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-900 rounded-xl relative overflow-hidden">
            <div className="font-mono text-green-400 text-sm">
              {'<code>'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.1 }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                className="bg-green-400 w-1 h-4 inline-block ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
          </div>
        );

      case "bold-expand":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="font-black text-sunset-600"
              initial={{ fontSize: '16px', fontWeight: 400 }}
              whileHover={{ fontSize: '28px', fontWeight: 900 }}
              transition={{ duration: 0.4 }}
            >
              BOLD
            </motion.div>
          </div>
        );

      case "geometric-formation":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="relative">
              <motion.div
                className="w-8 h-8 border-2 border-sunset-500"
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 45 }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="absolute top-2 left-2 w-4 h-4 bg-sunset-500 rounded-full"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              />
            </div>
          </div>
        );

      case "handwritten":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.svg width="80" height="40" viewBox="0 0 80 40">
              <motion.path
                d="M10,30 Q30,10 50,30 T70,20"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                className="text-sunset-600 dark:text-sunset-400"
                initial={{ pathLength: 0 }}
                whileHover={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </motion.svg>
          </div>
        );

      // 6. 공간 설계
      case "dense-grid":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="grid grid-cols-6 gap-0.5">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-sunset-400 rounded-sm"
                  initial={{ opacity: 0.3, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02, duration: 0.2 }}
                />
              ))}
            </div>
          </div>
        );

      case "spacious-layout":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="flex justify-between items-center w-20">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-8 bg-gradient-to-b from-sunset-400 to-sunset-500 rounded"
                  initial={{ height: "16px", opacity: 0.5 }}
                  whileHover={{ height: "32px", opacity: 1 }}
                  transition={{ delay: i * 0.2, duration: 0.4 }}
                />
              ))}
            </div>
          </div>
        );

      case "minimal-focus":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-8 h-8 bg-gradient-to-br from-sunset-500 to-gold-500 rounded-lg"
              initial={{ scale: 0.5 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div
              className="absolute inset-0 border border-gray-300 rounded-xl"
              initial={{ borderWidth: "1px" }}
              whileHover={{ borderWidth: "4px" }}
              transition={{ duration: 0.3 }}
            />
          </div>
        );

      case "layered-depth":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="relative">
              <motion.div
                className="w-12 h-8 bg-sunset-200 rounded-lg"
                initial={{ z: 0 }}
                whileHover={{ z: 10 }}
              />
              <motion.div
                className="absolute top-2 left-2 w-12 h-8 bg-sunset-400 rounded-lg"
                initial={{ z: 0 }}
                whileHover={{ z: 20 }}
              />
              <motion.div
                className="absolute top-4 left-4 w-12 h-8 bg-sunset-600 rounded-lg"
                initial={{ z: 0 }}
                whileHover={{ z: 30 }}
              />
            </div>
          </div>
        );

      case "container-scroll":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <div className="w-20 h-16 border-2 border-gray-300 rounded-lg overflow-hidden">
              <motion.div
                className="w-full h-20 bg-gradient-to-b from-sunset-200 to-sunset-400 flex flex-col justify-center items-center space-y-1"
                initial={{ y: 0 }}
                whileHover={{ y: -16 }}
                transition={{ duration: 0.5 }}
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="w-12 h-1 bg-white/50 rounded" />
                ))}
              </motion.div>
            </div>
          </div>
        );

      case "edge-to-edge":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gradient-to-r from-sunset-500 to-purple-600 rounded-xl relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
            <motion.div
              className="text-white font-bold text-lg"
              initial={{ scale: 0.8, opacity: 0.7 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              FULL
            </motion.div>
          </div>
        );

      // 7. 컴포넌트 스타일
      case "flat-click":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
            <motion.div
              className="w-16 h-8 bg-sunset-500 rounded-lg flex items-center justify-center text-white text-sm font-medium"
              whileHover={{ backgroundColor: "#f97316" }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              Flat
            </motion.div>
          </div>
        );

      case "material-ripple":
        return (
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
          <div className={`h-32 mb-6 flex items-center justify-center ${iconBg} rounded-xl relative overflow-hidden`}>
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
