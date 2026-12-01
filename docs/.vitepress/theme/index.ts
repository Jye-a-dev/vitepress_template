import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { ExampleShowcase } from '@/features/example';
import './style.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ExampleShowcase', ExampleShowcase);
  },
} satisfies Theme;
