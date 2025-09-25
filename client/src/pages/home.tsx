import { useState } from "react";
import { motion } from "framer-motion";
import { Brush, ArrowDown, BarChart3, Shuffle, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { designCategories } from "@/data/design-options";
import { SelectionCard } from "@/components/selection-card";
import { ProgressBar } from "@/components/progress-bar";
import { GenerateButton } from "@/components/generate-button";
import { MarkdownModal } from "@/components/markdown-modal";
import { SelectionSidebar } from "@/components/selection-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useSelection } from "@/hooks/use-selection";

import { projectExamples } from "@/data/project-examples";

export default function Home() {
  const {
    selections,
    updateSelection,
    clearSelection,
    getProgress,
    getProgressPercentage,
    isComplete,
    generateMarkdown,
    totalCategories,
    projectDescription,
    updateProjectDescription,
    previousProjectDescription,
    undoProjectDescription
  } = useSelection();

  const [showModal, setShowModal] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState("");

  const handleGenerate = () => {
    if (getProgress() > 0) {
      const markdown = generateMarkdown();
      setGeneratedMarkdown(markdown);
      setShowModal(true);
    }
  };

  const generateRandomDescription = () => {
    const randomIndex = Math.floor(Math.random() * projectExamples.length);
    updateProjectDescription(projectExamples[randomIndex]);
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
            <div className="text-sm text-gray-600 dark:text-white">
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
        {/* Unique & Gorgeous Abstract Motion Graphics */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Dynamic Gradient Orbs - Layer 1 */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-pink-500/15 via-sunset-500/20 to-gold-400/15 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.4, 0.8, 1.2, 1],
              rotate: [0, 120, 240, 360],
              x: [0, 100, -50, 50, 0],
              y: [0, -50, 80, -30, 0]
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <motion.div
            className="absolute top-1/3 right-1/5 w-80 h-80 bg-gradient-to-br from-purple-500/20 via-indigo-500/15 to-sunset-400/20 rounded-full blur-2xl"
            animate={{ 
              scale: [1.2, 0.9, 1.5, 1],
              rotate: [360, 180, 90, 0],
              x: [0, -80, 60, 0],
              y: [0, 70, -40, 0]
            }}
            transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-br from-cyan-500/15 via-blue-500/20 to-purple-400/15 rounded-full blur-xl"
            animate={{ 
              scale: [1, 1.6, 1.1, 1.3, 1],
              rotate: [0, -150, -300, -450],
              x: [0, 40, -70, 30, 0],
              y: [0, -60, 50, -20, 0]
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Orbital Motion System - Layer 2 */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-1 h-1"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="absolute w-32 h-32 bg-gradient-to-r from-gold-400/25 to-orange-500/25 rounded-full blur-xl"
              style={{ x: -200, y: -16 }}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.div
            className="absolute top-1/2 left-1/2 w-1 h-1"
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="absolute w-24 h-24 bg-gradient-to-r from-pink-400/30 to-rose-500/30 rounded-full blur-lg"
              style={{ x: 250, y: -12 }}
              animate={{ 
                scale: [0.8, 1.2, 0.8],
                opacity: [0.4, 0.9, 0.4]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Complex Geometric Patterns - Layer 3 */}
          <motion.div
            className="absolute top-16 right-16 w-40 h-40"
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <div className="relative w-full h-full">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 bg-gradient-to-r from-sunset-400/40 to-gold-400/40 dark:from-sunset-300/40 dark:to-gold-300/40"
                  style={{
                    left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 8)}%`,
                    top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 8)}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.5, 1]
                  }}
                  transition={{ 
                    duration: 15 + i * 2, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: i * 0.5
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Flowing Wave Patterns - Layer 4 */}
          <motion.div
            className="absolute bottom-20 left-20 w-60 h-2 bg-gradient-to-r from-transparent via-sunset-400/30 to-transparent dark:via-sunset-300/30"
            animate={{
              scaleX: [1, 2, 0.5, 1.5, 1],
              x: [0, 100, -50, 75, 0],
              rotateZ: [0, 15, -15, 10, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="absolute top-32 left-32 w-48 h-2 bg-gradient-to-r from-transparent via-purple-400/25 to-transparent dark:via-purple-300/25"
            animate={{
              scaleX: [0.8, 1.8, 1.2, 0.6, 0.8],
              x: [0, -80, 60, -40, 0],
              rotateZ: [0, -20, 20, -10, 0]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />

          {/* Particle-like Elements - Layer 5 */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-3 h-3 rounded-full ${
                i % 4 === 0 ? 'bg-sunset-400/60 dark:bg-sunset-300/60' :
                i % 4 === 1 ? 'bg-gold-400/60 dark:bg-gold-300/60' :
                i % 4 === 2 ? 'bg-purple-400/60 dark:bg-purple-300/60' :
                'bg-pink-400/60 dark:bg-pink-300/60'
              }`}
              style={{
                left: `${10 + (i * 7) % 80}%`,
                top: `${15 + (i * 11) % 70}%`
              }}
              animate={{
                y: [0, -30, 0, 20, 0],
                x: [0, 20, -15, 10, 0],
                opacity: [0.3, 0.9, 0.5, 1, 0.3],
                scale: [0.5, 1.2, 0.8, 1.5, 0.5]
              }}
              transition={{
                duration: 15 + (i % 5) * 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.8
              }}
            />
          ))}

          {/* Morphing Abstract Shapes - Layer 6 */}
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-28 h-28 border-3 border-gradient-to-r from-sunset-400/40 to-gold-400/40 dark:from-sunset-300/40 dark:to-gold-300/40"
            animate={{
              borderRadius: ["0%", "50%", "25%", "75%", "0%"],
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 1.3, 0.9, 1.2, 1]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background: 'linear-gradient(45deg, rgba(251, 146, 60, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
              border: '2px solid',
              borderImage: 'linear-gradient(45deg, rgba(251, 146, 60, 0.4), rgba(245, 158, 11, 0.4)) 1'
            }}
          />

          {/* Spiral Motion Elements - Layer 7 */}
          <motion.div
            className="absolute top-1/2 left-1/2"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-6 h-6 bg-gradient-to-r from-cyan-400/50 to-blue-400/50 dark:from-cyan-300/50 dark:to-blue-300/50 rounded-full blur-sm"
                style={{
                  left: `${(i * 30) - 180}px`,
                  top: `${Math.sin(i * 0.5) * 50}px`,
                }}
                animate={{
                  scale: [0.5, 1.5, 0.8, 1.2, 0.5],
                  opacity: [0.3, 0.8, 0.5, 0.9, 0.3]
                }}
                transition={{
                  duration: 12 + i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 1.2
                }}
              />
            ))}
          </motion.div>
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
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 dark:text-white mb-4 font-medium">
              AI를 위한 당신의 디자인 페르소나
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-white mb-8 max-w-2xl mx-auto">
              클릭으로 완성하세요 • Your Design Persona for AI, Crafted in Clicks
            </p>

            {/* Project Description Input */}
            <motion.div
              className="max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 text-center">
                  어떤 사이트를 만들고 싶으신가요?
                </h3>
                <div className="space-y-3">
                  <Textarea
                    value={projectDescription}
                    onChange={(e) => updateProjectDescription(e.target.value)}
                    placeholder="예: 개인 포트폴리오 웹사이트를 만들고 싶습니다..."
                    className="min-h-24 text-sm sm:text-base leading-relaxed resize-none"
                    data-testid="textarea-home-project-description"
                  />
                  <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                    <span>선택사항: 나중에 수정할 수 있어요</span>
                    <div className="flex space-x-2">
                      <Button
                        onClick={generateRandomDescription}
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-xs text-sunset-600 dark:text-sunset-400 hover:text-sunset-700 dark:hover:text-sunset-300"
                        data-testid="button-random-description"
                      >
                        <Shuffle className="w-3 h-3 mr-1" />
                        랜덤 생성
                      </Button>
                      {previousProjectDescription && previousProjectDescription !== projectDescription && (
                        <Button
                          onClick={undoProjectDescription}
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-xs text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300"
                          data-testid="button-undo-description"
                        >
                          <RefreshCw className="w-3 h-3 mr-1 scale-x-[-1]" />
                          되돌리기
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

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
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">10단계로 완성하는 나만의 디자인 시스템</h2>
            <p className="text-gray-600 dark:text-white text-lg">각 카테고리에서 하나씩 선택하여 완벽한 디자인 페르소나를 만들어보세요</p>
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
                  <p className="text-sm font-medium text-gray-700 dark:text-orange-400">{category.title.split(' ')[0]}</p>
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
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                {category.id}. {category.title}
              </h2>
              <p className="text-gray-600 dark:text-white text-lg">{category.description}</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">
              {category.options.map((option) => (
                <SelectionCard
                  key={option.id}
                  option={option}
                  category={category.id}
                  isSelected={selections[category.id]?.value === option.id}
                  onSelect={updateSelection}
                  onClearSelection={clearSelection}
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
            <p className="text-gray-300 dark:text-orange-400 text-lg font-bold">현재까지 선택한 요소들로 구성된 디자인 시스템을 확인하세요</p>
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
                      <p className="text-sm text-gray-300 dark:text-white font-bold">{selection.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-300 dark:text-white">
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
              <p className="text-gray-400 dark:text-white">AI를 위한 당신의 디자인 페르소나, 클릭으로 완성하세요</p>
            </div>
            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-500 dark:text-orange-400">&copy; 2024 Vibe Canvas. All rights reserved.</p>
              <Link href="/admin/stats">
                <span className="text-gray-600 dark:text-gray-500 text-xs hover:text-gray-400 transition-colors cursor-pointer" data-testid="admin-stats-link">
                  관리자
                </span>
              </Link>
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
