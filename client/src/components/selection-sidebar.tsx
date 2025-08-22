import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { DesignSelection } from "@shared/schema";
import { designCategories } from "@/data/design-options";

interface SelectionSidebarProps {
  selections: Record<string, DesignSelection>;
  totalCategories: number;
}

export function SelectionSidebar({ selections, totalCategories }: SelectionSidebarProps) {
  const selectedCount = Object.keys(selections).length;
  const progressPercentage = (selectedCount / totalCategories) * 100;

  return (
    <div className="w-80 h-full bg-white/95 backdrop-blur-md shadow-2xl border-l border-sunset-200" data-testid="selection-sidebar">
      <div className="p-6 h-full overflow-y-auto">
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            선택된 디자인 시스템
          </h3>
          <div className="text-sm text-gray-600 mb-4">
            {selectedCount}/{totalCategories} 카테고리 선택 완료
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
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
              <motion.div
                key={category.id}
                className={`
                  p-4 rounded-xl border-2 transition-all duration-300
                  ${isSelected 
                    ? 'bg-sunset-50 border-sunset-300' 
                    : 'bg-gray-50 border-gray-200'
                  }
                `}
                layout
                data-testid={`sidebar-category-${category.id}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                      ${isSelected ? 'bg-sunset-500 text-white' : 'bg-gray-300 text-gray-600'}
                    `}>
                      {isSelected ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        category.id
                      )}
                    </div>
                    <span className="text-sm font-medium text-gray-700">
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
                    <h4 className="font-semibold text-sunset-700 text-sm mb-1">
                      {selection.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {selection.description}
                    </p>
                  </motion.div>
                ) : (
                  <p className="text-xs text-gray-500 italic">
                    선택 대기 중...
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Complete Status */}
        {selectedCount === totalCategories && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-xl"
          >
            <div className="flex items-center space-x-2 mb-2">
              <Check className="w-5 h-5 text-green-600" />
              <span className="font-bold text-green-800">모든 선택 완료!</span>
            </div>
            <p className="text-sm text-green-700">
              이제 마크다운 생성 버튼을 클릭하여 완성된 디자인 시스템을 확인하세요.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}