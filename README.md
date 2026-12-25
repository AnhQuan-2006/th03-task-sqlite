# TH03 – QUẢN LÝ CÔNG VIỆC BẰNG SQLITE

## 1. Giới thiệu
Ứng dụng quản lý công việc được xây dựng bằng React Native và Expo, sử dụng SQLite để lưu trữ dữ liệu cục bộ.

## 2. Công nghệ
- React Native
- Expo
- JavaScript
- SQLite (expo-sqlite)

## 3. Hướng dẫn cài đặt và chạy

**Bước 1:** Cài đặt thư viện:

```bash
npm install
npx expo install expo-sqlite
```

**Bước 2:** Khởi chạy ứng dụng:

```bash
npx expo start
```

**Bước 3:** Nhấn `w` để chạy trên trình duyệt hoặc quét mã QR bằng Expo Go để mở trên điện thoại.

## 4. Chức năng chính
- Thêm công việc mới.
- Hiển thị danh sách công việc.
- Sửa thông tin công việc.
- Xóa công việc có xác nhận.
- Tìm kiếm công việc.
- Đánh dấu công việc đã hoàn thành.
- Lưu dữ liệu bằng SQLite.

## 5. Hình ảnh giao diện

### Giao diện chính
<img width="1915" height="902" alt="image" src="https://github.com/user-attachments/assets/2fb46a72-9ec7-4f93-9a89-0d4787e904f4" />


### Giao diện thêm công việc

<img width="1911" height="395" alt="image" src="https://github.com/user-attachments/assets/529b5b8e-1f02-41f0-8fdd-9b809bf4324c" />

### Sau khi thêm công việc

<img width="1917" height="578" alt="image" src="https://github.com/user-attachments/assets/c4d8772b-77f8-4d21-b2a1-f5de5722b5f8" />



### Giao diện danh sách công việc
<img width="1907" height="442" alt="image" src="https://github.com/user-attachments/assets/f20ba0c6-204b-4396-90d0-f715f416f9e7" />


### Giao diện xác nhận xóa

<img width="1857" height="900" alt="image" src="https://github.com/user-attachments/assets/cf2ef35f-32d3-484d-8cc5-5b4c30c18be6" />

### Sau khi xóa

<img width="1913" height="863" alt="image" src="https://github.com/user-attachments/assets/99e958e8-8545-4754-b116-fbe06b672152" />


### Giao diện tìm kiếm công việc


<img width="1917" height="325" alt="image" src="https://github.com/user-attachments/assets/38ba9626-3af4-48a5-8f86-b016f5e35fd8" />


## 6. Kiểm thử
- [x] Thêm công việc.
- [x] Xóa công việc.
- [ ] Sửa công việc.
- [ ] Tìm kiếm.
- [ ] Đánh dấu hoàn thành.
- [ ] Kiểm tra dữ liệu sau khi mở lại ứng dụng trên Android/iOS.

## 7. Kết luận
Ứng dụng giúp em thực hành các thao tác CRUD với SQLite, kết nối cơ sở dữ liệu cục bộ với giao diện React Native và xây dựng ứng dụng quản lý công việc cơ bản.
