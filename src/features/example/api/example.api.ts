import { env } from '@/config/env';
import type { CreateExampleInput, ExampleItem } from '../types';

const SEED_ITEMS: ExampleItem[] = [
  {
    id: 'ex-1',
    title: 'Thin Routes & Feature-Based Hybrid',
    summary:
      'Giữ docs/index.md và theme thật mỏng; toàn bộ nghiệp vụ tách riêng trong src/features/.',
    category: 'architecture',
    createdAt: '2026-01-15',
  },
  {
    id: 'ex-2',
    title: 'Vue 3 <script setup> + TypeScript Strict',
    summary: 'Sử dụng type-based defineProps và defineEmits với kiểm tra kiểu bằng vue-tsc.',
    category: 'component',
    createdAt: '2026-01-18',
  },
  {
    id: 'ex-3',
    title: 'Tailwind CSS v4 & Zod Validation',
    summary:
      'Tích hợp @tailwindcss/vite không cần tailwind.config.js, validate env và form bằng Zod.',
    category: 'guide',
    createdAt: '2026-01-20',
  },
];

export function getExampleApiEndpoint(): string {
  return `${env.VITE_API_BASE_URL}/examples`;
}

export function fetchInitialExamples(): ExampleItem[] {
  return SEED_ITEMS.map((item) => ({ ...item }));
}

export function createLocalExample(input: CreateExampleInput): ExampleItem {
  return {
    id: `ex-${Date.now()}`,
    title: input.title,
    summary: input.summary,
    category: input.category,
    createdAt: new Date().toISOString().slice(0, 10),
  };
}
