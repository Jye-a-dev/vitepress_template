# Quy Chuẩn Kiến Trúc & Phát Triển — VitePress Template

Tài liệu này là nguồn chuẩn duy nhất cho mọi AI Agent và lập trình viên khi làm việc trên repository này.

## 1. Kiến trúc bắt buộc: Thin Routes/Pages + Feature-Based Hybrid

- `docs/` chỉ chứa nội dung Markdown và cấu hình VitePress (`docs/.vitepress/`). Trang chủ (`docs/index.md`) và theme (`docs/.vitepress/theme/index.ts`) phải giữ thật mỏng, chỉ đóng vai trò mount component từ `src/features/`.
- Toàn bộ logic nghiệp vụ đặt trong `src/features/<feature-name>/` với các thư mục chuẩn: `api/`, `components/`, `schemas/`, `services/` (hoặc `stores/`), `types/`.
- UI primitives tái sử dụng toàn cục đặt trong `src/components/ui/` (`BaseButton.vue`, `BaseCard.vue`, `BaseBadge.vue`).
- Tiện ích dùng chung đặt trong `src/utils/` (như `cn.ts`) và cấu hình môi trường validate bằng Zod đặt trong `src/config/env.ts`.
- Luôn dùng path alias `@/*` trỏ tới `./src/*`, không dùng relative import sâu (`../../../`).

## 2. Quy chuẩn Vue 3, TypeScript & Styling

- **BẮT BUỘC** dùng `<script setup lang="ts">` với type-based `defineProps<...>()` và `defineEmits<...>()`.
- **CẤM TUYỆT ĐỐI** Vue Options API (`data()`, `methods`, `computed` object) và `any` không có lý do rõ ràng.
- Dùng Tailwind CSS v4 qua `@tailwindcss/vite` và `@import "tailwindcss";` trong CSS theme. Không tạo `tailwind.config.js`.
- Luôn gộp class động bằng helper `cn()` từ `@/utils/cn`. Sử dụng icon từ `lucide-vue-next`.
- Mọi dữ liệu đầu vào (form, API payload, biến môi trường `VITE_*`) phải được validate bằng `zod`.

## 3. Biến môi trường & Port

- Port mặc định là `5000` qua `.env` (`PORT=5000`), ưu tiên `process.env.PORT` khi chạy CLI/CI.
- Không hardcode port hoặc URL API trong mã nguồn; đọc qua `src/config/env.ts` và cập nhật `.env.example` khi thêm biến mới.
- Không commit file `.env` lên Git.

## 4. Chất lượng mã nguồn & Git Workflow

- Trước khi hoàn thành task, bắt buộc pass 100%: `npm run type-check`, `npm run lint`, và `npm run build`.
- Tuân thủ **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `style:`, `test:`, `chore:`) đã được bảo vệ bởi Husky + Commitlint.
- Không tự ý tạo các file báo cáo thừa (`.md`, `.log`, `.txt`) ở thư mục gốc ngoài bộ tài liệu chuẩn.
