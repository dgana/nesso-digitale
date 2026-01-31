export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  status: ProjectStatus;
  year: number;
  client: string;
}

export type ProjectCategory = 
  | "web-app"
  | "mobile-app"
  | "e-commerce"
  | "fintech"
  | "healthcare";

export type ProjectStatus = "completed" | "in-progress" | "planned";

export type SortField = "title" | "year" | "client";
export type SortOrder = "asc" | "desc";

export interface FilterState {
  search: string;
  categories: ProjectCategory[];
  statuses: ProjectStatus[];
  yearRange: [number, number];
}

export interface SortState {
  field: SortField;
  order: SortOrder;
}
