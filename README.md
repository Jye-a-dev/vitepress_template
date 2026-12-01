# VitePress Template

Repository template chuẩn hóa cho tài liệu kỹ thuật và ứng dụng tĩnh/tương tác xây dựng trên **VitePress + Vue 3 + TypeScript Strict + Tailwind CSS v4**, áp dụng kiến trúc **Thin Routes/Pages + Feature-Based Hybrid**.

## 1. Giới thiệu & Tech Stack

Template được thiết kế sẵn cho môi trường production và tối ưu cho cả lập trình viên lẫn AI Coding Agents (`AGENTS.md` / `CLAUDE.md`):

- **Thin Docs & Theme**: `docs/index.md` và `docs/.vitepress/theme/index.ts` chỉ đóng vai trò mount component từ `src/features/`.
- **Vue 3 `<script setup lang="ts">`**: Bắt buộc type-based `defineProps<...>()` / `defineEmits<...>()`, cấm Options API.
- **Tailwind CSS v4 Native**: Tích hợp trực tiếp qua `@tailwindcss/vite`, không cần `tailwind.config.js`.
- **Type-Safe & Validated**: Kiểm tra kiểu chặt chẽ với TypeScript 6 + `vue-tsc` và validate biến môi trường/form bằng Zod v4.
- **Chất lượng tự động**: ESLint Flat Config, Prettier + `prettier-plugin-tailwindcss`, Husky, lint-staged và Commitlint.

| Thành phần            | Thư viện                                             | Phiên bản (`package.json`)          |
| --------------------- | ---------------------------------------------------- | ----------------------------------- |
| Framework SSG / Docs  | `vitepress`                                          | `^1.6.4`                            |
| UI Library            | `vue`                                                | `^3.5.46`                           |
| Ngôn ngữ & Type-check | `typescript` / `vue-tsc`                             | `^6.0.3` / `^3.3.14`                |
| Styling               | `tailwindcss` / `@tailwindcss/vite`                  | `^4.3.5` / `^4.3.5`                 |
| Class Utilities       | `clsx` / `tailwind-merge`                            | `^2.1.1` / `^3.7.2`                 |
| Icons                 | `lucide-vue-next`                                    | `^1.0.0`                            |
| Schema Validation     | `zod`                                                | `^4.6.7`                            |
| Linter                | `eslint` / `typescript-eslint` / `eslint-plugin-vue` | `^10.16.0` / `^8.74.0` / `^10.13.0` |
| Formatter             | `prettier` / `prettier-plugin-tailwindcss`           | `^3.10.1` / `^0.8.1`                |
| Git Hooks & Commits   | `husky` / `lint-staged` / `@commitlint/cli`          | `^9.1.7` / `^17.6.3` / `^21.3.0`    |

## 2. Yêu cầu hệ thống

- **Node.js**: `>= 22.x` (khuyến nghị dùng đúng phiên bản trong `.nvmrc`: `22`)
- **npm**: `>= 10.x`
- **Git**: `>= 2.x`
- **VS Code Extensions khuyến nghị** (đã khai báo trong `.vscode/extensions.json`):
  - Vue - Official (`Vue.volar`)
  - Tailwind CSS IntelliSense (`bradlc.vscode-tailwindcss`)
  - ESLint (`dbaeumer.vscode-eslint`)
  - Prettier - Code formatter (`esbenp.prettier-vscode`)

## 3. Quick Start

```bash
# 1. Clone repository
git clone <repository-url> vitepress_template
cd vitepress_template

# 2. Tạo file biến môi trường từ bản mẫu
cp .env.example .env

# 3. Cài đặt dependencies
npm install

# 4. Khởi chạy dev server (mặc định http://localhost:5000)
npm run dev
```

Mở trình duyệt tại `http://localhost:5000`. Khi cần ghi đè port tạm thời mà không sửa `.env`, chỉ cần truyền biến môi trường `PORT` (ví dụ trên PowerShell: `$env:PORT="5001"; npm run dev`).

## 4. Biến môi trường (`.env`)

Mọi biến `VITE_*` được validate tại runtime qua `src/config/env.ts` bằng `zod`.

| Biến                | Bắt buộc         | Giá trị mặc định (`.env.example`) | Mô tả                                                                                             |
| ------------------- | ---------------- | --------------------------------- | ------------------------------------------------------------------------------------------------- |
| `PORT`              | Không            | `5000`                            | Cổng chạy VitePress dev/preview server. Ưu tiên `process.env.PORT` trước `.env`, fallback `5000`. |
| `VITE_APP_URL`      | Có (có fallback) | `http://localhost:5000`           | URL công khai của ứng dụng/trang tài liệu (validate định dạng URL bằng Zod).                      |
| `VITE_API_BASE_URL` | Có (có fallback) | `http://localhost:8000/api`       | Base URL cho các lời gọi API backend trong `src/features/*/api/`.                                 |

## 5. Sơ đồ cây thư mục & Quy tắc đặt file

```text
vitepress_template/
├── .github/
│   └── pull_request_template.md    # Mẫu Pull Request chuẩn
├── .husky/
│   ├── commit-msg                  # Kiểm tra Conventional Commits
│   └── pre-commit                  # Chạy lint-staged trước khi commit
├── .vscode/
│   ├── extensions.json             # Extensions khuyến nghị
│   └── settings.json               # Format on save & ESLint auto-fix
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts              # Cấu hình VitePress, Tailwind v4, alias @/*, loadEnv
│   │   └── theme/
│   │       ├── index.ts            # Thin theme entry (đăng ký component từ src/features/)
│   │       └── style.css           # @import "tailwindcss" + custom dark variant
│   ├── guide/
│   │   └── index.md                # Trang tài liệu hướng dẫn
│   └── index.md                    # Thin home page mount <ExampleShowcase />
├── scripts/
│   └── run-vitepress.mjs           # Wrapper đọc PORT từ process.env / .env cho dev & preview
├── src/
│   ├── components/
│   │   └── ui/                     # UI primitives tái sử dụng (BaseButton, BaseCard, BaseBadge)
│   ├── config/
│   │   └── env.ts                  # Validate biến môi trường bằng Zod
│   ├── features/
│   │   └── example/                # Feature module chuẩn (Feature-Based Hybrid)
│   │       ├── api/                # Giao tiếp API / nguồn dữ liệu
│   │       ├── components/         # Component Vue của riêng feature
│   │       ├── schemas/            # Zod validation schemas
│   │       ├── services/           # Business logic & xử lý dữ liệu
│   │       ├── types/              # TypeScript interfaces/types
│   │       └── index.ts            # Public barrel export của feature
│   └── utils/
│       └── cn.ts                   # Helper gộp class (clsx + tailwind-merge)
├── .env.example                    # File mẫu biến môi trường
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── AGENTS.md                       # Quy chuẩn kiến trúc dành cho AI Agents
├── CLAUDE.md                       # Tham chiếu @AGENTS.md
├── commitlint.config.mjs
├── eslint.config.mjs
├── package.json
├── README.md
└── tsconfig.json
```

**Quy tắc đặt file:**

- Component Vue dùng **PascalCase** (`ExampleShowcase.vue`, `BaseButton.vue`).
- Tiện ích, service, schema, API dùng **kebab-case** hoặc hậu tố phân vai (`example.schema.ts`, `example.service.ts`, `example.api.ts`).
- Luôn import qua path alias `@/*` (trỏ tới `./src/*`).

## 6. NPM Scripts & Quy ước Conventional Commits

### Danh sách Scripts

| Lệnh                 | Chức năng                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------- |
| `npm run dev`        | Khởi chạy VitePress dev server theo `PORT` trong `process.env` hoặc `.env` (mặc định `5000`). |
| `npm run build`      | Build static site VitePress vào `docs/.vitepress/dist`.                                       |
| `npm run preview`    | Xem trước bản build production theo `PORT` cấu hình.                                          |
| `npm run type-check` | Kiểm tra kiểu toàn dự án bằng `vue-tsc --noEmit`.                                             |
| `npm run lint`       | Kiểm tra lỗi và quy chuẩn code bằng ESLint Flat Config.                                       |
| `npm run format`     | Định dạng toàn bộ mã nguồn bằng Prettier + `prettier-plugin-tailwindcss`.                     |

### Quy ước Conventional Commits

Mọi commit đều được kiểm tra tự động qua **Husky + Commitlint** theo định dạng:

```text
<type>(<scope>): <mô tả ngắn gọn>
```

Các `<type>` chuẩn:

- `feat`: Thêm tính năng mới
- `fix`: Sửa lỗi
- `docs`: Cập nhật tài liệu
- `refactor`: Tái cấu trúc mã nguồn không đổi hành vi
- `style`: Chỉnh sửa định dạng/CSS không đổi logic
- `test`: Thêm hoặc cập nhật kiểm thử
- `chore`: Cập nhật cấu hình, tooling, dependencies
