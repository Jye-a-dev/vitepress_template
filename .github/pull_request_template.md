## Mô tả thay đổi

<!-- Tóm tắt ngắn gọn mục đích của Pull Request này -->

## Loại thay đổi

- [ ] `feat`: Tính năng mới
- [ ] `fix`: Sửa lỗi
- [ ] `docs`: Cập nhật tài liệu VitePress / README
- [ ] `refactor`: Tái cấu trúc mã nguồn (không thay đổi hành vi)
- [ ] `chore`: Cấu hình, tooling, dependencies

## Checklist kiểm tra

- [ ] Đã chạy `npm run type-check` không có lỗi
- [ ] Đã chạy `npm run lint` không có lỗi/cảnh báo
- [ ] Đã chạy `npm run build` thành công
- [ ] Chỉ sử dụng Vue 3 `<script setup lang="ts">` (không dùng Options API)
- [ ] Không hardcode biến môi trường hoặc port
- [ ] Tuân thủ kiến trúc Thin Routes/Pages + Feature-Based Hybrid
