import { createLocalExample, fetchInitialExamples } from '../api/example.api';
import { createExampleSchema } from '../schemas/example.schema';
import type { CreateExampleInput, ExampleCategory, ExampleItem, ValidationResult } from '../types';

export function getExamples(category?: ExampleCategory | 'all'): ExampleItem[] {
  const items = fetchInitialExamples();
  if (!category || category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function validateAndCreateExample(
  payload: CreateExampleInput,
): ValidationResult<ExampleItem> {
  const parsed = createExampleSchema.safeParse(payload);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === 'string' && !errors[field]) {
        errors[field] = issue.message;
      }
    }
    return { success: false, errors };
  }

  return {
    success: true,
    data: createLocalExample(parsed.data),
  };
}
