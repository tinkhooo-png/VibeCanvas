import { useState } from "react";
import { motion } from "framer-motion";
import { Brush, ArrowDown } from "lucide-react";
import { designCategories } from "@/data/design-options";
import { SelectionCard } from "@/components/selection-card";
import { ProgressBar } from "@/components/progress-bar";
import { GenerateButton } from "@/components/generate-button";
import { MarkdownModal } from "@/components/markdown-modal";
import { SelectionSidebar } from "@/components/selection-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSelection } from "@/hooks/use-selection";

export default function Home() {
  const {
    selections,
    updateSelection,
    getProgress,
    getProgressPercentage,
    isComplete,
    generateMarkdown,
    totalCategories
  } = useSelection();

  const [showModal, setShowModal] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState("");

  const handleGenerate = () => {
    if (isComplete()) {
      const markdown = generateMarkdown();
      setGeneratedMarkdown(markdown);
      setShowModal(true);
    }
  };

  const scrollToFirstSection = () => {
    const firstSection = document.getElementById('category-1');
    if (firstSection) {
      firstSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToCategory = (categoryId: string) => {
    const section = document.getElementById(`category-${categoryId}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <ProgressBar progress={getProgressPercentage()} />
      
      {/* Fixed Header Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Vibe Canvas
            </h1>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {getProgress()}/{totalCategories} 완료
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 pr-0 lg:pr-80 pt-16">
        <ThemeToggle />
        <GenerateButton
          isVisible={getProgress() > 0}
          isComplete={isComplete()}
          currentProgress={getProgress()}
          totalCategories={totalCategories}
          onGenerate={handleGenerate}
        />

        {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0">
          {/* Animated geometric shapes */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-sunset-500/10 to-gold-400/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-sunset-400/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
              x: [0, -40, 0],
              y: [0, 40, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gradient-to-br from-gold-500/15 to-orange-400/15 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -180, -360],
              x: [0, 30, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Floating abstract shapes */}
          <motion.div
            className="absolute top-20 right-20 w-32 h-32 border-2 border-sunset-400/20 dark:border-sunset-300/20 rotate-45"
            animate={{ rotate: [45, 225, 405] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-32 right-1/3 w-24 h-24 border-2 border-gold-400/30 dark:border-gold-300/30 rounded-full"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-10 w-16 h-16 bg-gradient-to-r from-sunset-400/20 to-gold-400/20 dark:from-sunset-300/20 dark:to-gold-300/20 transform rotate-12"
            animate={{ 
              rotate: [12, 372, 732],
              x: [0, 20, 0]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-poppins font-bold bg-gradient-to-r from-sunset-500 via-sunset-600 to-gold-500 bg-clip-text text-transparent mb-6">
              Vibe Canvas
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 dark:text-gray-200 mb-4 font-medium">
              AI를 위한 당신의 디자인 페르소나
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
              클릭으로 완성하세요 • Your Design Persona for AI, Crafted in Clicks
            </p>

            <motion.button
              onClick={scrollToFirstSection}
              className="bg-gradient-to-r from-sunset-500 to-sunset-600 hover:from-sunset-600 hover:to-sunset-700 dark:from-sunset-600 dark:to-sunset-700 dark:hover:from-sunset-700 dark:hover:to-sunset-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold shadow-xl hover:shadow-sunset-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 mx-auto"
              data-testid="start-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>시작하기</span>
              <ArrowDown className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Progress Overview */}
      <section className="py-16 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">10단계로 완성하는 나만의 디자인 시스템</h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">각 카테고리에서 하나씩 선택하여 완벽한 디자인 페르소나를 만들어보세요</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {designCategories.map((category) => {
              const isSelected = selections[category.id];
              const stepNumber = parseInt(category.id);
              
              return (
                <div
                  key={category.id}
                  className={`
                    step-indicator bg-white rounded-xl p-4 text-center shadow-lg border-2 transition-all duration-300
                    ${isSelected 
                      ? 'border-sunset-500 bg-sunset-50 transform scale-105' 
                      : 'border-gray-200'
                    }
                  `}
                  data-testid={`step-indicator-${category.id}`}
                >
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold transition-colors
                    ${isSelected ? 'bg-sunset-500 text-white' : 'bg-gray-300 text-white'}
                  `}>
                    {stepNumber}
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{category.title.split(' ')[0]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design Categories */}
      {designCategories.map((category, index) => (
        <section
          key={category.id}
          id={`category-${category.id}`}
          className={`py-16 ${
            index % 2 === 0 
              ? 'bg-gradient-to-br from-white to-sunset-50/30' 
              : 'bg-gradient-to-br from-sunset-50/30 to-white'
          }`}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                {category.id}. {category.title}
              </h2>
              <p className="text-gray-600 text-lg">{category.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {category.options.map((option) => (
                <SelectionCard
                  key={option.id}
                  option={option}
                  category={category.id}
                  isSelected={selections[category.id]?.value === option.id}
                  onSelect={updateSelection}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Results Preview Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-sunset-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">선택된 디자인 시스템 미리보기</h2>
            <p className="text-gray-300 text-lg">현재까지 선택한 요소들로 구성된 디자인 시스템을 확인하세요</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              {getProgress() > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(selections).map(([category, selection]) => (
                    <div
                      key={category}
                      className="bg-white/20 rounded-lg p-4 border border-white/30"
                    >
                      <h4 className="font-semibold text-sunset-200 mb-2">카테고리 {category}</h4>
                      <h5 className="font-bold text-white mb-1">{selection.title}</h5>
                      <p className="text-sm text-gray-300">{selection.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-300">
                  <Brush className="text-6xl mb-4 opacity-50 mx-auto" />
                  <p className="text-xl">선택을 완료하면 여기서 미리보기를 확인할 수 있습니다</p>
                  <p className="text-sm mt-2 opacity-75">선택 진행률: {getProgress()}/{totalCategories}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-6 text-center">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Vibe Canvas</h3>
              <p className="text-gray-400">AI를 위한 당신의 디자인 페르소나, 클릭으로 완성하세요</p>
            </div>
            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-500">&copy; 2024 Vibe Canvas. All rights reserved.</p>
            </div>
          </div>
        </footer>

        <MarkdownModal
          markdown={generatedMarkdown}
          isOpen={showModal}
          onClose={() => setShowModal(false)}
        />
      </div>
      
      {/* Fixed Sidebar */}
      <div className="hidden lg:block fixed top-0 right-0 h-full">
        <SelectionSidebar
          selections={selections}
          totalCategories={totalCategories}
          onCategoryClick={scrollToCategory}
        />
      </div>
      
      {/* Mobile Bottom Sheet */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        <SelectionSidebar
          selections={selections}
          totalCategories={totalCategories}
          onCategoryClick={scrollToCategory}
          isMobile={true}
        />
      </div>
    </div>
  );
}
