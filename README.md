# TH03 – Ứng dụng quản lý công việc bằng SQLite

## 1. Giới thiệu

Ứng dụng quản lý công việc được xây dựng bằng React Native và Expo, sử dụng SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị.

Ứng dụng hỗ trợ thêm, sửa, xóa, tìm kiếm và đánh dấu hoàn thành công việc.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- expo-sqlite
- SQLite

## 3. Chức năng chính

- Thêm công việc mới.
- Chỉnh sửa thông tin công việc.
- Xóa công việc.
- Hiển thị danh sách công việc.
- Tìm kiếm theo tên hoặc mô tả.
- Đánh dấu công việc đã hoàn thành.
- Ngăn chặn thêm công việc trùng tên.
- Lưu dữ liệu cục bộ bằng SQLite.
- Dữ liệu được đọc lại từ SQLite khi mở ứng dụng.

## 4. Cấu trúc dự án


<img width="243" height="344" alt="image" src="https://github.com/user-attachments/assets/e2172e7c-19cf-455a-ab79-becdc99ec5bb" />


## 5. Hướng dẫn chạy ứng dụng

### Bước 1: Chuẩn bị

- Cài Node.js.
- Cài ứng dụng Expo Go trên điện thoại Android hoặc iOS.
- Mở dự án trên Expo Snack.

### Bước 2: Cài đặt thư viện

Thêm thư viện `expo-sqlite` trong mục Dependencies của Snack. Chọn phiên bản tương thích với Expo SDK của dự án.

### Bước 3: Chạy ứng dụng

- Mở dự án trên Expo Snack.
- Chọn Android hoặc iOS.
- Quét mã QR bằng Expo Go.
- Chờ ứng dụng khởi tạo SQLite.

### Bước 4: Kiểm tra

- Thêm một công việc.
- Sửa thông tin công việc.
- Xóa một công việc.
- Tìm kiếm công việc.
- Thử nhập tên công việc đã tồn tại.
- Đóng ứng dụng và mở lại để kiểm tra dữ liệu.

## 6. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|---|
| 1 | Thêm công việc | Lưu thành công | Chưa kiểm thử |
| 2 | Sửa công việc | Cập nhật thành công | Chưa kiểm thử |
| 3 | Xóa công việc | Xóa khỏi danh sách | Chưa kiểm thử |
| 4 | Tìm kiếm | Hiển thị kết quả phù hợp | Chưa kiểm thử |
| 5 | Nhập tên công việc trùng | Hiện thông báo trùng | Chưa kiểm thử |
| 6 | Để trống tên công việc | Hiện thông báo yêu cầu nhập tên | Chưa kiểm thử |
| 7 | Đóng và mở lại ứng dụng | Dữ liệu cũ vẫn còn | Chưa kiểm thử |

## 7. Hình ảnh minh chứng trên ios:

| thứ tự | Ảnh |
|---|---|
| 01-giao-dien.png | <img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/bca0d122-22eb-48c8-9bf5-53d3ecb8850f" />
 |
| 02-them-cong-viec.png |<img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/060e3087-f0d1-4857-b37f-e9148b6697a3" />
 |
| 03-sua-cong-viec.png |<img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/560088e8-562f-4c63-bc8b-4195d12a9fb5" />
|
| 04-xoa-cong-viec.png |<img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/ffba3645-49b5-4bad-a4b6-411b6c6b4130" />
 |
| 05-tim-kiem.png | <img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/877eb459-5226-465b-9412-1334066e3adc" />
 |
| 06-du-lieu-trung.png | <img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/16191cb6-1b68-4d98-a4f7-ab1efdcf33bc" />
 |
| 07-du-lieu-sau-khi-mo-lai.png | <img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/04ab7e60-1edb-4d28-8424-9b0cfc020f83" />
 |

## 8. Liên kết GitHub

GitHub Repository: https://github.com/vothanhphuc2809-dot/TH03-TaskManager-SQLite

Expo Snack: https://snack.expo.dev/@thanhphuc79/th03-taskmanager-sqlite

## 9. Kết luận

Ứng dụng được xây dựng nhằm thực hành quản lý dữ liệu cục bộ bằng SQLite trong React Native. Các chức năng chính gồm thêm, sửa, xóa, tìm kiếm và cập nhật trạng thái công việc.

Ứng dụng sử dụng cơ sở dữ liệu SQLite lưu trực tiếp trên thiết bị, không phụ thuộc vào máy chủ để thực hiện các thao tác quản lý công việc.
