import { useSelectionContext } from "@/contexts/selection-context";

export function useSelection() {
  return useSelectionContext();
}
