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

| Ảnh | Nội dung |
|---|---|
| 01-giao-dien.png | <img width="870" height="1885" alt="image" src="https://github.com/user-attachments/assets/bca0d122-22eb-48c8-9bf5-53d3ecb8850f" />
 |
| 02-them-cong-viec.png | Thêm công việc thành công |
| 03-sua-cong-viec.png | Cập nhật công việc |
| 04-xoa-cong-viec.png | Xóa công việc |
| 05-tim-kiem.png | Kết quả tìm kiếm |
| 06-du-lieu-trung.png | Thông báo công việc trùng tên |
| 07-du-lieu-sau-khi-mo-lai.png | Dữ liệu vẫn còn sau khi mở lại ứng dụng |

## 8. Liên kết GitHub

GitHub Repository: https://github.com/vothanhphuc2809-dot/TH03-TaskManager-SQLite

Expo Snack: https://snack.expo.dev/@thanhphuc79/th03-taskmanager-sqlite

## 9. Kết luận

Ứng dụng được xây dựng nhằm thực hành quản lý dữ liệu cục bộ bằng SQLite trong React Native. Các chức năng chính gồm thêm, sửa, xóa, tìm kiếm và cập nhật trạng thái công việc.

Ứng dụng sử dụng cơ sở dữ liệu SQLite lưu trực tiếp trên thiết bị, không phụ thuộc vào máy chủ để thực hiện các thao tác quản lý công việc.
