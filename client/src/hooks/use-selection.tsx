import { useState } from "react";
import { DesignSelection } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export function useSelection() {
  const [selections, setSelections] = useState<Record<string, DesignSelection>>({});
  const totalCategories = 10;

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
