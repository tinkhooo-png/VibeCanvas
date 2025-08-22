import { useState } from "react";
import { DesignSelection } from "@shared/schema";

export function useSelection() {
  const [selections, setSelections] = useState<Record<string, DesignSelection>>({});
  const totalCategories = 10;

  const updateSelection = (category: string, value: string, title: string, description: string) => {
    setSelections(prev => ({
      ...prev,
      [category]: {
        category,
        value,
        title,
        description
      }
    }));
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
    return getProgress() === totalCategories;
  };

  const generateMarkdown = () => {
    if (!isComplete()) {
      throw new Error("All categories must be selected before generating markdown");
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('ko-KR');
    const timeStr = now.toLocaleTimeString('ko-KR');
    
    let markdown = `# UI 마크다운 - ${dateStr} ${timeStr}\n\n`;
    markdown += `## 최종 선택된 UI 디자인 시스템\n\n`;
    markdown += `--- \n\n`;
    
    Object.entries(selections).forEach(([category, selection]) => {
      markdown += `### ${selection.title}\n\n`;
      markdown += `## ${selection.description}\n\n`;
    });
    
    return markdown;
  };

  return {
    selections,
    updateSelection,
    clearSelection,
    getProgress,
    getProgressPercentage,
    isComplete,
    generateMarkdown,
    totalCategories
  };
}
