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
    switch (option.motionType) {
      case "zen-circle":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-50 rounded-xl relative overflow-hidden">
            <motion.svg
              width="64"
              height="64"
              viewBox="0 0 64 64"
              className="absolute"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 2 }}
            >
              <motion.circle
                cx="32"
                cy="32"
                r="24"
                fill="none"
                stroke="#1f2937"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                whileHover={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </motion.svg>
          </div>
        );
      
      case "tech-grid":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-900 rounded-xl relative overflow-hidden">
            <div className="grid grid-cols-6 gap-1 opacity-50">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-cyan-400 rounded"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: i * 0.2, duration: 0.3 }}
                />
              ))}
            </div>
          </div>
        );
      
      case "growing-plant":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-green-50 rounded-xl relative overflow-hidden">
            <div className="relative">
              <motion.div
                className="w-4 h-8 bg-green-500 rounded-t-full transform origin-bottom"
                initial={{ scaleY: 1 }}
                whileHover={{ scaleY: 1.5 }}
                transition={{ duration: 1 }}
              />
              <motion.div
                className="absolute -top-2 -left-1 w-6 h-4 bg-green-400 rounded-full"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              />
              <motion.div
                className="absolute -top-2 -right-1 w-6 h-4 bg-green-400 rounded-full"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 1 }}
              />
            </div>
          </div>
        );
      
      case "luxury-text":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gradient-to-br from-purple-900 to-black rounded-xl relative overflow-hidden">
            <motion.div
              className="text-4xl font-serif text-gold-400"
              initial={{ opacity: 0, scale: 0.75 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              transition={{ duration: 1 }}
            >
              E
            </motion.div>
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-gold-400/20 to-transparent"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
          </div>
        );
      
      case "bouncing-shapes":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gradient-to-br from-pink-200 to-yellow-200 rounded-xl relative overflow-hidden">
            <div className="flex space-x-2">
              {['bg-red-400', 'bg-blue-400', 'bg-green-400'].map((color, i) => (
                <motion.div
                  key={i}
                  className={`w-6 h-6 ${color} rounded-full`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
            <motion.div
              className="absolute top-2 right-2 text-2xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              😊
            </motion.div>
          </div>
        );
      
      case "building-blocks":
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-blue-50 rounded-xl relative overflow-hidden">
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-6 bg-blue-500"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                />
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="h-32 mb-6 flex items-center justify-center bg-gray-50 rounded-xl relative overflow-hidden">
            <motion.div
              className="w-16 h-16 bg-sunset-500 rounded-full"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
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
          bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl 
          transition-all duration-300 border-4
          ${isSelected 
            ? 'border-sunset-500 bg-sunset-50 transform -translate-y-2 scale-105' 
            : 'border-transparent hover:border-sunset-200'
          }
        `}
      >
        {renderMotionGraphic()}
        
        <h3 className="text-xl font-bold text-gray-800 mb-3">{option.title}</h3>
        <p className="text-gray-600 mb-4">{option.description}</p>
        
        <div className="text-sm text-sunset-600 bg-sunset-50 rounded-lg p-2">
          <div className="flex items-start space-x-2">
            <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>추천: {option.recommendation}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
