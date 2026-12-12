# IN4203 — Lập Trình Cho Thiết Bị Di Động

> **Trường:** Đại học Đồng Tháp  
> **Khoa:** Công nghệ và Kỹ thuật  
> **Học phần:** IN4203 — Lập trình cho thiết bị di động  
> **Giảng viên hướng dẫn:** ThS. Nguyễn Tuấn Kiệt  
> **Sinh viên thực hiện:** Nguyễn Huỳnh Phúc Thịnh  
> **Lớp:** ĐHCNTT24B-IT  
> **Mã số sinh viên:** `0024417329`  
> **Năm học:** 2026 – 2027  

---

## 📚 Giới thiệu học phần

Kho lưu trữ này dùng để quản lý toàn bộ mã nguồn thực hành theo từng chương của học phần **Lập trình cho thiết bị di động (IN4203)** sử dụng **React Native**, **Expo** và **TypeScript**.

Dự án thực hành xuyên suốt học phần là ứng dụng mẫu **Cà phê gần tôi (`CafeGanToi`)**, được phát triển tăng dần qua 10 chương:
* **Nền tảng & Giao diện:** Expo (`blank-typescript`), Component, Props, State, `StyleSheet` và Flexbox.
* **Điều hướng & Dữ liệu:** Navigation (Tab, Chi tiết), Danh sách (`FlatList`), Lọc & Tìm kiếm, Trạng thái tải dữ liệu.
* **Tính năng di động:** Bản đồ & Định vị GPS, Form đặt bàn, Modal xác nhận, Cử chỉ (Gestures) & Yêu thích.
* **Quy trình quản lý mã nguồn:** Git, GitHub, quy ước **Conventional Commits**, làm việc theo nhánh riêng, Rebase & Pull Request.

---

## 🗺 Mục lục bài thực hành các chương

| Thư mục | Nhánh Git | Nội dung trọng tâm | Trạng thái |
| :---: | :--- | :--- | :---: |
| **`Ch01/`** | `feature/ch01-tong-quan-expo` | Tổng quan lập trình di động, khởi tạo Expo & màn hình Hello World | Hoàn thành ✅ |
| **`Ch02/`** | `feature/ch02-native-component` | Ứng dụng Native, tách component `CafeCard`, Props & `useState` | Hoàn thành ✅ |
| **`Ch03/`** | `feature/ch03-flexbox-layout` | Bố cục giao diện với Flexbox | Chuẩn bị ⏳ |
| **`Ch04/`** | `feature/ch04-navigation` | Điều hướng màn hình (Tab, Chi tiết quán) | Sắp tới 📅 |
| **`Ch05/`** | `feature/ch05-list-search` | Hiển thị danh sách, lọc và tìm kiếm | Sắp tới 📅 |
| **`Ch06/`** | `feature/ch06-loading-data` | Tiến độ, xử lý bất đồng bộ & tải dữ liệu | Sắp tới 📅 |
| **`Ch07/`** | `feature/ch07-maps-location` | Bản đồ & Định vị vị trí quán | Sắp tới 📅 |
| **`Ch08/`** | `feature/ch08-input-form` | Đầu vào người dùng & Form đặt bàn | Sắp tới 📅 |
| **`Ch09/`** | `feature/ch09-modal-dialog` | Modal & Hộp thoại xác nhận | Sắp tới 📅 |
| **`Ch10/`** | `feature/ch10-gestures` | Cử chỉ (vuốt, chạm) & danh sách yêu thích | Sắp tới 📅 |

---

## 🚀 Hướng dẫn chạy dự án

Chọn thư mục chương muốn chạy (ví dụ Chương 2):

```bash
cd Ch02/CafeGanToi
npm install
npx expo start
```

Sau đó quét mã QR bằng ứng dụng **Expo Go** trên điện thoại, hoặc nhấn `a` (Android Emulator) / `i` (iOS Simulator) / `w` (Web).

---

## 🛠 Công nghệ & Quy trình sử dụng

* **Framework & Ngôn ngữ:** React Native, Expo, TypeScript (`strict: true`)
* **Môi trường phát triển:** Visual Studio Code, Node.js, Expo Go
* **Quản lý mã nguồn:** Git CLI & GitHub
* **Quy ước Commit:** [Conventional Commits](https://www.conventionalcommits.org/) (`type(scope): subject`)
* **Quy trình làm việc:** `main` → tạo nhánh `feature/chXX-...` → Commit từng bước → Rebase lên `origin/main` → Mở Pull Request (`What / Why / How to test`) → Review & Merge
