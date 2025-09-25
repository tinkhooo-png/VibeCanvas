import { motion } from "framer-motion";
import { useSelection } from "@/hooks/use-selection";
import { useLocation } from "wouter";
import { designCategories } from "@/data/design-options";

interface SelectionStatusPanelProps {
  className?: string;
}

export function SelectionStatusPanel({ className = "" }: SelectionStatusPanelProps) {
  const { selections, getProgress, totalCategories, projectDescription } = useSelection();
  const [, setLocation] = useLocation();

  const progress = getProgress();
  const progressPercentage = (progress / totalCategories) * 100;

  const handleChipClick = (categoryId: string) => {
    setLocation(`/wizard/${categoryId}`);
  };

  return (
    <motion.div
      className={`fixed top-16 left-0 right-0 z-40 ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      data-testid="selection-status-panel"
    >
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Progress indicator */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-sunset-500 to-gold-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-white">
                  진행률: {progress}/{totalCategories}
                </span>
              </div>
              
              {/* Progress bar */}
              <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <motion.div
                  className="h-2 bg-gradient-to-r from-sunset-500 to-gold-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              
              {/* Complete indicator */}
              {progress === totalCategories && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-sm text-green-600 dark:text-green-400 font-medium"
                  data-testid="completion-indicator"
                >
                  ✨ 완료!
                </motion.div>
              )}
            </div>

            {/* Category chips */}
            <div className="hidden md:flex items-center space-x-1">
              {designCategories.map((category) => {
                const selection = selections[category.id];
                const isSelected = !!selection;
                
                return (
                  <motion.button
                    key={category.id}
                    onClick={() => handleChipClick(category.id)}
                    className={`
                      px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center space-x-1.5 min-w-fit
                      ${isSelected 
                        ? 'bg-sunset-500 text-white shadow-md hover:bg-sunset-600' 
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                      }
                    `}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title={isSelected ? `${category.id}. ${category.title}: ${selection.title}` : `${category.id}. ${category.title} (선택 대기)`}
                    aria-label={isSelected ? `카테고리 ${category.id} ${selection.title} 선택됨. 클릭하여 수정` : `카테고리 ${category.id} ${category.title} 선택하러 가기`}
                    data-testid={`status-chip-${category.id}`}
                  >
                    <span className="font-bold">{category.id}</span>
                    <span className="hidden lg:inline-block truncate max-w-32">
                      {isSelected ? selection.title : category.title.split(' ')[0]}
                    </span>
                  </motion.button>
                );
              })}
              
              {/* 8번 프로젝트 설명 버튼 */}
              <motion.button
                onClick={() => setLocation('/wizard/8')}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center space-x-1.5 min-w-fit
                  ${projectDescription.trim() 
                    ? 'bg-sunset-500 text-white shadow-md hover:bg-sunset-600' 
                    : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                  }
                `}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title={projectDescription.trim() ? "8. 프로젝트 설명: 작성됨" : "8. 프로젝트 설명 (선택사항)"}
                aria-label={projectDescription.trim() ? "프로젝트 설명 작성됨. 클릭하여 수정" : "프로젝트 설명 작성하러 가기"}
                data-testid="status-chip-8"
              >
                <span className="font-bold">8</span>
                <span className="hidden lg:inline-block truncate max-w-32">
                  {projectDescription.trim() ? '프로젝트 설명' : '설명'}
                </span>
              </motion.button>
            </div>
            
            {/* Mobile compact chips */}
            <div className="md:hidden flex items-center space-x-1 overflow-x-auto">
              {designCategories.slice(0, 5).map((category) => {
                const selection = selections[category.id];
                const isSelected = !!selection;
                
                return (
                  <motion.button
                    key={category.id}
                    onClick={() => handleChipClick(category.id)}
                    className={`
                      w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-all duration-200 flex-shrink-0
                      ${isSelected 
                        ? 'bg-sunset-500 text-white shadow-md' 
                        : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-600'
                      }
                    `}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`mobile-chip-${category.id}`}
                  >
                    {category.id}
                  </motion.button>
                );
              })}
              {designCategories.length > 5 && (
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">+{designCategories.length - 5}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}