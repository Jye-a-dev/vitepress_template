<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@/utils/cn';

interface BaseCardProps {
  title?: string;
  description?: string;
  class?: string;
}

const props = withDefaults(defineProps<BaseCardProps>(), {
  title: undefined,
  description: undefined,
  class: '',
});

const classes = computed(() =>
  cn(
    'rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors dark:border-slate-800 dark:bg-slate-900/70',
    props.class,
  ),
);
</script>

<template>
  <section :class="classes">
    <header v-if="props.title || props.description || $slots.header" class="mb-4">
      <slot name="header">
        <h3 v-if="props.title" class="text-base font-semibold text-slate-900 dark:text-slate-100">
          {{ props.title }}
        </h3>
        <p v-if="props.description" class="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {{ props.description }}
        </p>
      </slot>
    </header>
    <slot />
  </section>
</template>
