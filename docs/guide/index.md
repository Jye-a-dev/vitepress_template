# Hướng dẫn kiến trúc

Repository này áp dụng mô hình **Thin Routes/Pages + Feature-Based Hybrid**:

- **`docs/`**: Chỉ chứa nội dung Markdown và cấu hình VitePress tối giản.
- **`src/components/ui/`**: Các UI primitives dùng chung (`BaseButton`, `BaseCard`, `BaseBadge`).
- **`src/features/<name>/`**: Đóng gói trọn vẹn từng tính năng theo `api/`, `components/`, `schemas/`, `services/`, `types/`.
- **`src/config/env.ts`**: Validate biến môi trường `VITE_*` bằng Zod.
- **`src/utils/cn.ts`**: Gộp class Tailwind CSS v4 an toàn với `clsx` + `tailwind-merge`.
