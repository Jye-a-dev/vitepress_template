<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import {
  CheckCircle2,
  FolderTree,
  Layers,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-vue-next';
import { BaseBadge, BaseButton, BaseCard } from '@/components/ui';
import { env } from '@/config/env';
import { getExampleApiEndpoint } from '../api/example.api';
import { getExamples, validateAndCreateExample } from '../services/example.service';
import type { CreateExampleInput, ExampleCategory, ExampleItem } from '../types';

interface ExampleShowcaseProps {
  heading?: string;
}

const props = withDefaults(defineProps<ExampleShowcaseProps>(), {
  heading: 'Feature-Based Hybrid Showcase',
});

const items = ref<ExampleItem[]>(getExamples());
const selectedCategory = ref<ExampleCategory | 'all'>('all');
const statusMessage = ref<string>('');
const formErrors = ref<Record<string, string>>({});

const form = reactive<CreateExampleInput>({
  title: '',
  summary: '',
  category: 'guide',
});

const categories: Array<{ value: ExampleCategory | 'all'; label: string }> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'component', label: 'Component' },
  { value: 'guide', label: 'Guide' },
];

const filteredItems = computed(() => {
  if (selectedCategory.value === 'all') {
    return items.value;
  }
  return items.value.filter((item) => item.category === selectedCategory.value);
});

const apiEndpoint = computed(() => getExampleApiEndpoint());

function badgeVariantFor(category: ExampleCategory): 'info' | 'success' | 'warning' {
  if (category === 'architecture') return 'info';
  if (category === 'component') return 'success';
  return 'warning';
}

function handleSubmit(): void {
  const result = validateAndCreateExample({
    title: form.title,
    summary: form.summary,
    category: form.category,
  });

  if (!result.success || !result.data) {
    formErrors.value = result.errors ?? {};
    statusMessage.value = '';
    return;
  }

  items.value = [result.data, ...items.value];
  form.title = '';
  form.summary = '';
  form.category = 'guide';
  formErrors.value = {};
  statusMessage.value = `Đã thêm mục "${result.data.title}" hợp lệ qua Zod schema.`;
}

function handleRemove(id: string): void {
  items.value = items.value.filter((item) => item.id !== id);
}

function handleReset(): void {
  items.value = getExamples();
  selectedCategory.value = 'all';
  formErrors.value = {};
  statusMessage.value = 'Đã khôi phục dữ liệu mẫu ban đầu.';
}
</script>

<template>
  <div class="mx-auto my-8 max-w-5xl space-y-6 px-4">
    <div
      class="flex flex-col gap-4 rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/80 via-white to-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-indigo-900/60 dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-950"
    >
      <div class="space-y-1.5">
        <div class="flex items-center gap-2">
          <BaseBadge variant="info">
            <Sparkles class="h-3.5 w-3.5" />
            VitePress + Vue 3 + Tailwind v4
          </BaseBadge>
          <BaseBadge variant="success">
            <ShieldCheck class="h-3.5 w-3.5" />
            Zod Verified
          </BaseBadge>
        </div>
        <h2 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {{ props.heading }}
        </h2>
        <p class="text-sm text-slate-600 dark:text-slate-400">
          App URL: <code class="font-mono text-xs">{{ env.VITE_APP_URL }}</code> · API Endpoint:
          <code class="font-mono text-xs">{{ apiEndpoint }}</code>
        </p>
      </div>

      <BaseButton variant="outline" size="sm" @click="handleReset">
        <RotateCcw class="h-4 w-4" />
        Khôi phục mẫu
      </BaseButton>
    </div>

    <div class="grid gap-6 lg:grid-cols-12">
      <BaseCard
        class="lg:col-span-5"
        title="Thêm mục tài liệu mẫu"
        description="Form được validate real-time bằng Zod v4 trước khi thêm vào danh sách."
      >
        <form class="space-y-4" @submit.prevent="handleSubmit">
          <div>
            <label
              for="example-title"
              class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Tiêu đề
            </label>
            <input
              id="example-title"
              v-model="form.title"
              type="text"
              placeholder="Ví dụ: Quy ước đặt tên composable"
              class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <p v-if="formErrors.title" class="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {{ formErrors.title }}
            </p>
          </div>

          <div>
            <label
              for="example-category"
              class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Phân loại
            </label>
            <select
              id="example-category"
              v-model="form.category"
              class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="guide">Guide</option>
              <option value="component">Component</option>
              <option value="architecture">Architecture</option>
            </select>
          </div>

          <div>
            <label
              for="example-summary"
              class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Mô tả ngắn
            </label>
            <textarea
              id="example-summary"
              v-model="form.summary"
              rows="3"
              placeholder="Mô tả ngắn gọn mục đích và phạm vi áp dụng..."
              class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <p v-if="formErrors.summary" class="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {{ formErrors.summary }}
            </p>
          </div>

          <BaseButton type="submit" class="w-full">
            <Plus class="h-4 w-4" />
            Thêm vào danh sách
          </BaseButton>

          <p
            v-if="statusMessage"
            class="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
          >
            <CheckCircle2 class="h-4 w-4 shrink-0" />
            <span>{{ statusMessage }}</span>
          </p>
        </form>
      </BaseCard>

      <BaseCard class="lg:col-span-7">
        <template #header>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <FolderTree class="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 class="text-base font-semibold text-slate-900 dark:text-slate-100">
                Danh sách mục ({{ filteredItems.length }})
              </h3>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <BaseButton
                v-for="cat in categories"
                :key="cat.value"
                :variant="selectedCategory === cat.value ? 'primary' : 'outline'"
                size="sm"
                @click="selectedCategory = cat.value"
              >
                {{ cat.label }}
              </BaseButton>
            </div>
          </div>
        </template>

        <ul v-if="filteredItems.length > 0" class="space-y-3">
          <li
            v-for="item in filteredItems"
            :key="item.id"
            class="flex items-start justify-between gap-3 rounded-lg border border-slate-200/80 p-3.5 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:hover:border-indigo-700"
          >
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {{ item.title }}
                </span>
                <BaseBadge :variant="badgeVariantFor(item.category)">
                  {{ item.category }}
                </BaseBadge>
              </div>
              <p class="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {{ item.summary }}
              </p>
              <p class="text-[11px] text-slate-400 dark:text-slate-500">
                Cập nhật: {{ item.createdAt }}
              </p>
            </div>
            <BaseButton
              variant="ghost"
              size="sm"
              aria-label="Xóa mục"
              @click="handleRemove(item.id)"
            >
              <Trash2 class="h-4 w-4 text-slate-500 hover:text-rose-600" />
            </BaseButton>
          </li>
        </ul>

        <div
          v-else
          class="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 py-10 text-center dark:border-slate-700"
        >
          <Layers class="mb-2 h-6 w-6 text-slate-400" />
          <p class="text-sm text-slate-500 dark:text-slate-400">
            Chưa có mục nào trong phân loại này.
          </p>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
