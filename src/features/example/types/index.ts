export type ExampleCategory = 'guide' | 'component' | 'architecture';

export interface ExampleItem {
  id: string;
  title: string;
  summary: string;
  category: ExampleCategory;
  createdAt: string;
}

export interface CreateExampleInput {
  title: string;
  summary: string;
  category: ExampleCategory;
}

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors?: Record<string, string>;
}
