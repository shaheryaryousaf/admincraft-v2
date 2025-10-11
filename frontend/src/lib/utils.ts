import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// ============================
// Class Name Utility
// Merge and deduplicate CSS class names using clsx and tailwind-merge
// ============================
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
