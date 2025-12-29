export interface DateDiff {
  month: number; // 0-based
  year: number;
  sortOrder: "ASC" | "DESC";
  category?: string | null;
}