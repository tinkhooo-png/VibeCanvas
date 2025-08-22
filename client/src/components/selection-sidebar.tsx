import { motion } from "framer-motion";
import { Check, ChevronUp } from "lucide-react";
import { DesignSelection } from "@shared/schema";
import { designCategories } from "@/data/design-options";
import { useState } from "react";

interface SelectionSidebarProps {
  selections: Record<string, DesignSelection>;
  totalCategories: number;
  onCategoryClick?: (categoryId: string) => void;
  isMobile?: boolean;
}

export function SelectionSidebar({ selections, totalCategories, onCategoryClick, isMobile = false }: SelectionSidebarProps) {
  const selectedCount = Object.keys(selections).length;
  const progressPercentage = (selectedCount / totalCategories) * 100;
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  if (isMobile) {
    return (
      <>
        {/* Mobile Toggle Button */}
        <motion.button
          onClick={() => setIsMobileExpanded(!isMobileExpanded)}
          className="p-4 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-200 dark:border-gray-700"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="mobile-sidebar-toggle"
        >
          <ChevronUp className={`w-6 h-6 text-gray-600 dark:text-white transition-transform ${isMobileExpanded ? 'rotate-180' : ''}`} />
        </motion.button>

        {/* Mobile Bottom Sheet */}
        {isMobileExpanded && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed inset-x-4 bottom-20 max-h-96 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-2xl border border-gray-200 dark:border-gray-700 rounded-t-2xl z-40"
            data-testid="mobile-sidebar-sheet"
          >
            <div className="p-4 overflow-y-auto max-h-80">
              {/* Mobile Header */}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                  선택된 디자인 시스템
                </h3>
                <div className="text-sm text-gray-600 dark:text-orange-400 mb-3">
                  {selectedCount}/{totalCategories} 카테고리 선택 완료
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                  <motion.div
                    className="h-2 bg-gradient-to-r from-sunset-500 to-gold-400 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
              
              {/* Mobile Category Grid */}
              <div className="grid grid-cols-2 gap-2">
                {designCategories.map((category) => {
                  const selection = selections[category.id];
                  const isSelected = !!selection;
                  
                  return (
                    <motion.button
                      key={category.id}
                      onClick={() => {
                        onCategoryClick?.(category.id);
                        setIsMobileExpanded(false);
                      }}
                      className={`
                        p-3 rounded-lg border transition-all duration-300 text-left
                        ${isSelected 
                          ? 'bg-sunset-50 dark:bg-sunset-900/20 border-sunset-300 dark:border-sunset-600' 
                          : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                        }
                      `}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-testid={`mobile-category-${category.id}`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`
                          w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold
                          ${isSelected ? 'bg-sunset-500 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-white'}
                        `}>
                          {isSelected ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            category.id
                          )}
                        </div>
                        <span className="text-xs font-medium text-gray-700 dark:text-white truncate">
                          {category.title.split(' ')[0]}
                        </span>
                      </div>
                      {isSelected && (
                        <p className="text-xs font-bold text-sunset-600 dark:text-orange-400 truncate">
                          {selection.title}
                        </p>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </>
    );
  }

  return (
    <div className="w-80 h-full bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-2xl border-l border-sunset-200 dark:border-gray-700" data-testid="selection-sidebar">
      <div className="p-6 h-full overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            선택된 디자인 시스템
          </h3>
          <div className="text-sm text-gray-600 dark:text-orange-400 mb-4">
            {selectedCount}/{totalCategories} 카테고리 선택 완료
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
            <motion.div
              className="h-2 bg-gradient-to-r from-sunset-500 to-gold-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Selection List */}
        <div className="space-y-4">
          {designCategories.map((category) => {
            const selection = selections[category.id];
            const isSelected = !!selection;
            
            return (
              <motion.button
                key={category.id}
                onClick={() => onCategoryClick?.(category.id)}
                className={`
                  w-full p-4 rounded-xl border-2 transition-all duration-300 text-left
                  ${isSelected 
                    ? 'bg-sunset-50 dark:bg-sunset-900/20 border-sunset-300 dark:border-sunset-600' 
                    : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                  }
                  hover:shadow-md hover:scale-105
                `}
                layout
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`sidebar-category-${category.id}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                      ${isSelected ? 'bg-sunset-500 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-white'}
                    `}>
                      {isSelected ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        category.id
                      )}
                    </div>
                    <span className={`text-sm font-medium ${
                      isSelected 
                        ? 'text-gray-700 dark:text-gray-800' 
                        : 'text-gray-700 dark:text-white'
                    }`}>
                      {category.title.split(' ')[0]}
                    </span>
                  </div>
                </div>
                
                {isSelected ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="font-bold text-sunset-700 dark:text-orange-400 text-sm mb-1">
                      {selection.title}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-800 leading-relaxed">
                      {selection.description}
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-orange-400 italic">
                    선택 대기 중...
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Complete Status */}
        {selectedCount === totalCategories && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-2 border-green-300 dark:border-green-600 rounded-xl"
          >
            <div className="flex items-center space-x-2 mb-2">
              <Check className="w-5 h-5 text-green-600 dark:text-orange-400" />
              <span className="font-bold text-green-800 dark:text-white">모든 선택 완료!</span>
            </div>
            <p className="text-sm text-green-700 dark:text-orange-400 font-bold">
              이제 마크다운 생성 버튼을 클릭하여 완성된 디자인 시스템을 확인하세요.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}