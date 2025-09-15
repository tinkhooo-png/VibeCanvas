import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { DesignSelection } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface SelectionContextType {
  selections: Record<string, DesignSelection>;
  updateSelection: (category: string, value: string, title: string, description: string) => Promise<void>;
  clearSelection: (category: string) => void;
  getProgress: () => number;
  getProgressPercentage: () => number;
  isComplete: () => boolean;
  generateMarkdown: () => string;
  totalCategories: number;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

const STORAGE_KEY = "vibe-canvas-selections";

interface SelectionProviderProps {
  children: ReactNode;
}

export function SelectionProvider({ children }: SelectionProviderProps) {
  const [selections, setSelections] = useState<Record<string, DesignSelection>>({});
  const totalCategories = 10;

  // Load selections from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsedSelections = JSON.parse(saved);
        setSelections(parsedSelections);
      }
    } catch (error) {
      console.error("Failed to load selections from localStorage:", error);
    }
  }, []);

  // Save selections to localStorage whenever selections change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
    } catch (error) {
      console.error("Failed to save selections to localStorage:", error);
    }
  }, [selections]);

  const updateSelection = async (category: string, value: string, title: string, description: string) => {
    setSelections(prev => ({
      ...prev,
      [category]: {
        category,
        value,
        title,
        description
      }
    }));
    
    // Track the selection for analytics
    try {
      await apiRequest("POST", "/api/analytics/selection", {
        category,
        optionId: value,
        title,
        description,
      });
    } catch (error) {
      console.error("Failed to track selection:", error);
      // Don't block the UI if analytics fails
    }
  };

  const clearSelection = (category: string) => {
    setSelections(prev => {
      const newSelections = { ...prev };
      delete newSelections[category];
      return newSelections;
    });
  };

  const getProgress = () => {
    return Object.keys(selections).length;
  };

  const getProgressPercentage = () => {
    return (getProgress() / totalCategories) * 100;
  };

  const isComplete = () => {
    return getProgress() >= 1; // 최소 1개 선택하면 완료
  };

  const generateMarkdown = () => {
    if (getProgress() === 0) {
      throw new Error("최소 하나의 카테고리를 선택해야 마크다운을 생성할 수 있습니다");
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('ko-KR');
    const timeStr = now.toLocaleTimeString('ko-KR');
    
    const selectionCount = getProgress();
    let markdown = `# UI 마크다운 - ${dateStr} ${timeStr}\n\n`;
    markdown += `## 선택된 UI 디자인 시스템 (${selectionCount}/${totalCategories})\n\n`;
    markdown += `--- \n\n`;
    
    Object.entries(selections).forEach(([category, selection]) => {
      markdown += `### ${selection.title}\n\n`;
      markdown += `## ${selection.description}\n\n`;
    });
    
    if (selectionCount < totalCategories) {
      markdown += `\n### 💡 팁\n\n`;
      markdown += `현재 ${selectionCount}개의 카테고리를 선택했습니다. `;
      markdown += `더 완성도 높은 디자인 시스템을 위해 나머지 ${totalCategories - selectionCount}개 카테고리도 선택해보세요!\n\n`;
    }
    
    return markdown;
  };

  const value: SelectionContextType = {
    selections,
    updateSelection,
    clearSelection,
    getProgress,
    getProgressPercentage,
    isComplete,
    generateMarkdown,
    totalCategories
  };

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelectionContext() {
  const context = useContext(SelectionContext);
  if (context === undefined) {
    throw new Error("useSelectionContext must be used within a SelectionProvider");
  }
  return context;
}