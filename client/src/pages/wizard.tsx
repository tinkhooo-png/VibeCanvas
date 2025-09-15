import { useParams, useLocation } from "wouter";
import { useEffect, useState, useCallback } from "react";
import { designCategories } from "@/data/design-options";
import { SelectionCard } from "@/components/selection-card";
import { ProgressBar } from "@/components/progress-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { MarkdownModal } from "@/components/markdown-modal";
import { SelectionStatusPanel } from "@/components/selection-status-panel";
import { useSelection } from "@/hooks/use-selection";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

function WizardPage() {
  const { step } = useParams<{ step: string }>();
  const [, setLocation] = useLocation();
  const {
    selections,
    updateSelection,
    getProgress,
    getProgressPercentage,
    totalCategories,
    generateMarkdown
  } = useSelection();

  const [showMarkdownModal, setShowMarkdownModal] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState("");

  useEffect(() => {
    // Validate step parameter
    const stepNumber = parseInt(step || "1", 10);
    
    // If step is not a number or outside 1-10 range, redirect to step 1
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

  // Get current category
  const currentCategory = designCategories[stepNumber - 1];
  
  if (!currentCategory) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="wizard-page-error">
        <h1 className="text-2xl font-bold text-red-600">카테고리를 찾을 수 없습니다</h1>
      </div>
    );
  }

  // Check if current step has a selection
  const hasCurrentSelection = useCallback(() => {
    return !!selections[currentCategory?.id];
  }, [selections, currentCategory]);

  // Check if previous button should be enabled
  const canGoBack = stepNumber > 1;

  // Check if next button should be enabled
  const canGoNext = stepNumber < totalCategories && hasCurrentSelection();

  // Check if we're on the last step
  const isLastStep = stepNumber === totalCategories;

  const handlePrevious = useCallback(() => {
    if (canGoBack) {
      setLocation(`/wizard/${stepNumber - 1}`);
    }
  }, [canGoBack, stepNumber, setLocation]);

  const handleNext = useCallback(() => {
    if (isLastStep && hasCurrentSelection()) {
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
  }, [isLastStep, hasCurrentSelection, canGoNext, stepNumber, setLocation, generateMarkdown]);

  const handleCloseMarkdownModal = () => {
    setShowMarkdownModal(false);
    setGeneratedMarkdown("");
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
          if (isLastStep && hasCurrentSelection()) {
            handleNext();
          } else if (canGoNext) {
            handleNext();
          }
          break;
        case 'Enter':
        case ' ':
          // Check if we're focused on a button
          if (document.activeElement?.getAttribute('data-testid') === 'button-previous' && canGoBack) {
            event.preventDefault();
            handlePrevious();
          } else if (document.activeElement?.getAttribute('data-testid') === 'button-next' && (canGoNext || (isLastStep && hasCurrentSelection()))) {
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
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white" data-testid="text-wizard-title">
              Vibe Canvas - 단계별 설정
            </h1>
            <div className="text-sm text-gray-600 dark:text-white" data-testid="text-step-indicator">
              {stepNumber}/{totalCategories} 단계
            </div>
          </div>
        </div>
      </div>
      
      {/* Theme Toggle */}
      <div className="fixed top-20 right-4 z-30">
        <ThemeToggle />
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-20">
        <div className="container mx-auto px-6">
          {/* Category Header */}
          <div className="text-center mb-12 pt-8">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4" data-testid="text-category-title">
              {currentCategory.id}. {currentCategory.title}
            </h2>
            <p className="text-gray-600 dark:text-white text-lg max-w-2xl mx-auto" data-testid="text-category-description">
              {currentCategory.description}
            </p>
          </div>
          
          {/* Selection Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto mb-16" data-testid="grid-selection-cards">
            {currentCategory.options.map((option) => (
              <SelectionCard
                key={option.id}
                option={option}
                category={currentCategory.id}
                isSelected={selections[currentCategory.id]?.value === option.id}
                onSelect={updateSelection}
                data-testid={`card-option-${option.id}`}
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
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={!canGoBack}
              aria-disabled={!canGoBack}
              aria-label={canGoBack ? "이전 단계로 이동" : "첫 번째 단계입니다"}
              className={`flex items-center gap-2 transition-all duration-200 ${
                !canGoBack 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105'
              }`}
              data-testid="button-previous"
            >
              <ArrowLeft className="w-4 h-4" />
              이전
            </Button>
            
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-300" data-testid="text-progress-status">
                전체 진행률: {getProgress()}/{totalCategories} 완료
              </p>
            </div>
            
            <Button
              onClick={handleNext}
              disabled={!(canGoNext || (isLastStep && hasCurrentSelection()))}
              aria-disabled={!(canGoNext || (isLastStep && hasCurrentSelection()))}
              aria-label={
                isLastStep && hasCurrentSelection() 
                  ? "마크다운 생성하기" 
                  : canGoNext 
                    ? "다음 단계로 이동" 
                    : "현재 단계에서 선택을 완료해주세요"
              }
              className={`flex items-center gap-2 transition-all duration-200 ${
                !(canGoNext || (isLastStep && hasCurrentSelection()))
                  ? 'opacity-50 cursor-not-allowed' 
                  : isLastStep && hasCurrentSelection()
                    ? 'bg-green-600 hover:bg-green-700 text-white hover:scale-105'
                    : 'hover:bg-blue-600 hover:scale-105'
              }`}
              data-testid="button-next"
            >
              {isLastStep && hasCurrentSelection() ? (
                <>
                  완료
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  다음
                  <ArrowRight className="w-4 h-4" />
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