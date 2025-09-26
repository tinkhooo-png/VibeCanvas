import { useParams, useLocation } from "wouter";
import { useEffect, useState, useCallback } from "react";
import { designCategories } from "@/data/design-options";
import { SelectionCard } from "@/components/selection-card";
import { ProgressBar } from "@/components/progress-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { MarkdownModal } from "@/components/markdown-modal";
import { SelectionStatusPanel } from "@/components/selection-status-panel";
import { useSelection } from "@/hooks/use-selection";
import { ArrowLeft, ArrowRight, Check, FileText, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { projectExamples } from "@/data/project-examples";

function WizardPage() {
  const { step } = useParams<{ step: string }>();
  const [, setLocation] = useLocation();
  const {
    selections,
    updateSelection,
    clearSelection,
    getProgress,
    getProgressPercentage,
    totalCategories,
    generateMarkdown,
    projectDescription,
    updateProjectDescription,
    previousProjectDescription,
    undoProjectDescription
  } = useSelection();

  const [showMarkdownModal, setShowMarkdownModal] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState("");

  useEffect(() => {
    // Validate step parameter
    const stepNumber = parseInt(step || "1", 10);
    
    // If step is not a number or outside valid range, redirect to step 1
    if (isNaN(stepNumber) || stepNumber < 1 || stepNumber > totalCategories) {
      setLocation("/wizard/1", { replace: true });
      return;
    }
    
    // If current URL doesn't match the normalized step, redirect
    if (step !== stepNumber.toString()) {
      setLocation(`/wizard/${stepNumber}`, { replace: true });
    }
  }, [step, setLocation, totalCategories]);

  const stepNumber = parseInt(step || "1", 10);

  // Don't render if we're about to redirect
  if (isNaN(stepNumber) || stepNumber < 1 || stepNumber > totalCategories) {
    return null;
  }

  // Check if this is the project description page (step 8)
  const isDescriptionPage = stepNumber === totalCategories;
  
  // Get current category (only for steps 1-7)
  const currentCategory = !isDescriptionPage ? designCategories[stepNumber - 1] : null;
  
  if (!isDescriptionPage && !currentCategory) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="wizard-page-error">
        <h1 className="text-2xl font-bold text-red-600">카테고리를 찾을 수 없습니다</h1>
      </div>
    );
  }

  // Check if current step has a selection
  const hasCurrentSelection = () => {
    if (isDescriptionPage) return true; // Description page is always considered complete
    return currentCategory ? !!selections[currentCategory.id] : false;
  };

  // Check if previous button should be enabled
  const canGoBack = stepNumber > 1;

  // Check if next button should be enabled
  const canGoNext = stepNumber < totalCategories;

  // Check if we're on the last step
  const isLastStep = stepNumber === totalCategories;

  const handlePrevious = useCallback(() => {
    if (canGoBack) {
      setLocation(`/wizard/${stepNumber - 1}`);
    }
  }, [canGoBack, stepNumber, setLocation]);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      // On last step, generate markdown instead of navigating
      try {
        const markdown = generateMarkdown();
        setGeneratedMarkdown(markdown);
        setShowMarkdownModal(true);
      } catch (error) {
        console.error("Failed to generate markdown:", error);
      }
    } else if (canGoNext) {
      setLocation(`/wizard/${stepNumber + 1}`);
    }
  }, [isLastStep, canGoNext, stepNumber, setLocation, generateMarkdown]);

  const handleCloseMarkdownModal = () => {
    setShowMarkdownModal(false);
    setGeneratedMarkdown("");
  };

  const handleFloatingMarkdown = () => {
    try {
      const markdown = generateMarkdown();
      setGeneratedMarkdown(markdown);
      setShowMarkdownModal(true);
    } catch (error) {
      console.error("Failed to generate markdown:", error);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle if not typing in an input or textarea
      if (event.target instanceof HTMLInputElement || 
          event.target instanceof HTMLTextAreaElement || 
          event.target instanceof HTMLSelectElement) {
        return;
      }

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          handlePrevious();
          break;
        case 'ArrowRight':
          event.preventDefault();
          if (canGoNext || isLastStep) {
            handleNext();
          }
          break;
        case 'Enter':
        case ' ':
          // Check if we're focused on a button
          if (document.activeElement?.getAttribute('data-testid') === 'button-previous' && canGoBack) {
            event.preventDefault();
            handlePrevious();
          } else if (document.activeElement?.getAttribute('data-testid') === 'button-next' && (canGoNext || isLastStep)) {
            event.preventDefault();
            handleNext();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrevious, handleNext, canGoBack, canGoNext, isLastStep, hasCurrentSelection]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sunset-50 via-white to-gold-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" data-testid="wizard-page">
      <ProgressBar progress={getProgressPercentage()} />
      
      {/* Fixed Header Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                onClick={() => setLocation("/")}
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs flex items-center space-x-1"
                data-testid="button-home"
              >
                <Home className="w-3 h-3" />
                <span className="hidden sm:inline">홈</span>
              </Button>
              <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white truncate" data-testid="text-wizard-title">
                Vibe Canvas - 단계별 설정
              </h1>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 dark:text-white flex-shrink-0" data-testid="text-step-indicator">
              {stepNumber}/{totalCategories}
            </div>
          </div>
        </div>
      </div>
      
      {/* Theme Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Floating Markdown Button */}
      {getProgress() > 0 && (
        <motion.div
          className="fixed bottom-24 sm:bottom-28 right-6 z-50 group"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            onClick={handleFloatingMarkdown}
            className="bg-sunset-500 hover:bg-sunset-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center focus-visible:ring-2 focus-visible:ring-sunset-300 focus-visible:outline-none"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="현재 선택으로 마크다운 생성"
            aria-describedby="floating-md-tooltip"
            data-testid="floating-markdown-button"
          >
            {/* Button core */}
            <div className="w-14 h-14 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            
            {/* Expandable text on hover and focus - CSS based for better UX */}
            <div className="max-w-0 opacity-0 group-hover:max-w-[8rem] group-hover:opacity-100 group-focus-visible:max-w-[8rem] group-focus-visible:opacity-100 transition-all duration-300 overflow-hidden whitespace-nowrap">
              <span className="px-4 text-sm font-medium">마크다운 생성</span>
            </div>
          </motion.button>
          
          {/* Tooltip */}
          <div 
            id="floating-md-tooltip"
            role="tooltip"
            className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none"
          >
            현재 선택사항으로 마크다운 생성
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4">
          {isDescriptionPage ? (
            <>
              {/* Project Description Page */}
              <div className="text-center mb-12 pt-8">
                <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4" data-testid="text-category-title">
                  8. 프로젝트 설명
                </h2>
                <p className="text-gray-600 dark:text-white text-lg max-w-2xl mx-auto" data-testid="text-category-description">
                  어떤 사이트를 만들고 싶으신지 자유롭게 설명해주세요. 이 정보는 AI가 더 정확한 디자인을 만드는 데 도움이 됩니다.
                </p>
              </div>
              
              <div className="max-w-4xl mx-auto">
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">프로젝트 설명</h3>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => {
                          const randomIndex = Math.floor(Math.random() * projectExamples.length);
                          updateProjectDescription(projectExamples[randomIndex]);
                        }}
                        variant="outline"
                        size="sm"
                        className="h-8 px-3 text-xs text-sunset-600 dark:text-sunset-400 border-sunset-300 dark:border-sunset-600 hover:bg-sunset-50 dark:hover:bg-sunset-900"
                        data-testid="button-wizard-random-description"
                      >
                        <RefreshCw className="w-3 h-3 mr-1" />
                        랜덤 생성
                      </Button>
                      {previousProjectDescription && previousProjectDescription !== projectDescription && (
                        <Button
                          onClick={undoProjectDescription}
                          variant="outline"
                          size="sm"
                          className="h-8 px-3 text-xs text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900"
                          data-testid="button-wizard-undo-description"
                        >
                          <RefreshCw className="w-3 h-3 mr-1 scale-x-[-1]" />
                          되돌리기
                        </Button>
                      )}
                    </div>
                  </div>
                  <Textarea
                    value={projectDescription}
                    onChange={(e) => updateProjectDescription(e.target.value)}
                    placeholder="예: 개인 포트폴리오 웹사이트를 만들고 싶습니다. UI/UX 디자이너로서 제 작업물들을 깔끔하게 보여주고, 연락처와 이력서도 함께 제공하고 싶어요. 모던하고 미니멀한 느낌으로 만들어주세요."
                    className="min-h-32 sm:min-h-40 text-sm sm:text-base leading-relaxed"
                    data-testid="textarea-project-description"
                  />
                  <div className="mt-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex justify-between items-center">
                    <span>선택사항: 빈칸으로 두어도 마크다운이 생성됩니다.</span>
                    <div className="flex items-center space-x-2" aria-live="polite" aria-atomic="true">
                      {projectDescription && (
                        <span className="text-sunset-600 dark:text-sunset-400 font-medium">
                          {projectDescription.length.toLocaleString()}자
                        </span>
                      )}
                      {projectDescription.length > 500 && (
                        <span className="text-amber-600 dark:text-amber-400 text-xs">
                          충분히 상세해요!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : currentCategory ? (
            <>
              {/* Category Header */}
              <div className="text-center mb-8 sm:mb-12 pt-6 sm:pt-8">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-3 sm:mb-4" data-testid="text-category-title">
                  {currentCategory.id}. {currentCategory.title}
                </h2>
                <p className="text-gray-600 dark:text-white text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4" data-testid="text-category-description">
                  {currentCategory.description}
                </p>
              </div>
              
              {/* Selection Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 justify-items-center mb-12 sm:mb-16 px-4" data-testid="grid-selection-cards">
                {currentCategory.options.map((option) => (
                  <SelectionCard
                    key={option.id}
                    option={option}
                    category={currentCategory.id}
                    isSelected={selections[currentCategory.id]?.value === option.id}
                    onSelect={updateSelection}
                    onClearSelection={clearSelection}
                  />
                ))}
              </div>

              {/* Selection Status */}
              {selections[currentCategory.id] && (
                <div className="max-w-4xl mx-auto mb-8">
                  <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2" data-testid="text-selected-title">
                        선택됨: {selections[currentCategory.id].title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300" data-testid="text-selected-description">
                        {selections[currentCategory.id].description}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={!canGoBack}
              aria-disabled={!canGoBack}
              aria-label={canGoBack ? "이전 단계로 이동" : "첫 번째 단계입니다"}
              size="sm"
              className={`flex items-center gap-1 sm:gap-2 transition-all duration-200 text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2 ${
                !canGoBack 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105'
              }`}
              data-testid="button-previous"
            >
              <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">이전</span>
            </Button>
            
            <div className="text-center flex-1 max-w-32 sm:max-w-none">
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300" data-testid="text-progress-status">
                <span className="hidden sm:inline">전체 진행률: </span>{getProgress()}/{totalCategories - 1}
              </p>
            </div>
            
            <Button
              onClick={handleNext}
              disabled={!(canGoNext || isLastStep)}
              aria-disabled={!(canGoNext || isLastStep)}
              aria-label={
                isLastStep 
                  ? "마크다운 생성하기" 
                  : "다음 단계로 이동"
              }
              size="sm"
              className={`flex items-center gap-1 sm:gap-2 transition-all duration-200 text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2 ${
                !(canGoNext || isLastStep)
                  ? 'opacity-50 cursor-not-allowed' 
                  : isLastStep
                    ? 'bg-green-600 hover:bg-green-700 text-white hover:scale-105'
                    : 'hover:bg-blue-600 hover:scale-105'
              }`}
              data-testid="button-next"
            >
              {isLastStep ? (
                <>
                  <span className="hidden sm:inline">완료</span>
                  <span className="sm:hidden">✓</span>
                  <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">다음</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Selection Status Panel */}
      <SelectionStatusPanel />

      {/* Markdown Modal */}
      <MarkdownModal
        markdown={generatedMarkdown}
        isOpen={showMarkdownModal}
        onClose={handleCloseMarkdownModal}
      />
    </div>
  );
}

export default WizardPage;