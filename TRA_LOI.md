# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CNTT18B01
- Mã lớp: CĐ-CNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

- Dữ liệu đầu vào sẽ là những văn bản mà người dùng nhập vào ô nhập nội dung.
- Kết quả cần hiện thị là:
 +Một ô văn bản để nhập nội dung cần ghi nhớ.
 +Nút Lưu để lưu kết quả.
 +Nút Xóa để xóa văn bản đã ghi vào ô dữ liệu và văn bản đã lưu.
 +Một ô để hiển thị thông tin sau khi lưu.
 +Khi chưa có nội dung để hiển thị, ô này sẽ hiển thị "Chưa lưu trữ nội dung".

### 1.2. Các state và vai trò

-Ứng dụng sẽ dùng các giá trị State:
 +Content: Dùng để lưu trữ dữ liệu mà người dùng lưu vào ô văn bản. Khi người dùng lưu và xóa dữ liệu này sẽ thay đổi/Cập nhật.
 +Result: Dùng để lưu dữ liệu khi người dùng nhấn nút Lưu, nội dung sẽ được hiển thị ở ô kết quả trên giao diện.

### 1.3. Luồng nhập / Lưu / Xóa

-Khi người dùng nhập dữ liệu: Nhập văn bản vào ô dữ liệu, ứng dụng cập nhật nội dung thông qua state content.
-Khi người dùng nhấn vào nút Lưu: Ứng dụng kiểm tra dữ liệu được nhập vào, loại bỏ những khoảng trống bằng hàm trim() .Nếu nội dung hợp lệ thì sẽ được lưu vào state result và hiển thị ở vùng kết quả.
-Khi người dùng nhấn vào nút Xóa: Ứng dụng sẽ xóa dữ liệu đã nhập trong ô văn bản và cả kết quả đã lưu trữ, sau đó ô dữ liệu trở về trạng thái "Chưa lưu trữ nội dung".

### 1.4. Đầu vào không hợp lệ và cách xử lý

-Tình Huống: Người dùng để trống nội dung hoặc chỉ nhập các dấu rồi nhấn lưu.
-Cách sử lý:
 +Sử dụng hàm trim() để loại bỏ những khoảng trống ở đầu và cuối.
 +Nếu nội dung rỗng thì không thực hiện lưu.
 +Hiển thị thông báo để người dùng nhập vào nội dung.
 +Giữ nội dung đã lưu từ trước, không ghi đè bằng nội dung rỗng.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@ducanh-cdcntt18b/mature-green-banana

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

-Lỗi nằm ở dòng code: onPress={increase()}

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

-Vì gọi hàm increase() khiến hàm được gọi ngay khi component hiển thị, thay vì chờ người dùng nhấn nút.

### 3.3. Cách sửa

-Cách sửa bỏ phần () ở trong onPress={increase}
-Kết quả khi nhấn nút Tăng thì giá trị count tăng thêm 1.

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

-Trạng thái trước thao tác: chưa lưu nội dung
-Dữ liệu: Thử nhập nội dung

**Hành động:**

-Nhấp vào nút Lưu

**Kết quả mong đợi:**

-Phần hiện kết quả: Thử nhập dữ liệu

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

-Trạng thái trước thao tác: chưa lưu nội dung.
-Dữ liệu rỗng.

**Hành động:**

-Nhấp vào nút Lưu

**Kết quả mong đợi:**

-Không lưu kết quả

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

-Trạng thái trước thao tác: chưa lưu nội dung.
-Dữ liệu là khoảng trắng.

**Hành động:**

-Nhấp vào nút Lưu

**Kết quả mong đợi:**

-Hiện cảnh báo : 'Vui lòng nhập nội dung!'
-Review trên Web: không hiện thông báo. Không ghi đè kết quả đã lưu từ trước. 
-Review trên android: hiển thị thông báo.Không ghi đè kết quả đã lưu từ trước. 
-Review trên iPhone: hiển thị thông báo.Không ghi đè kết quả đã lưu từ trước.

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

-Trạng thái trước thao tác: chưa lưu nội dung.
-Dữ liệu: Đã lưu nội dung đã xóa.

**Hành động:**

-Nhấn vào nút Lưu.
-Sau khi đã xác nhận đã lưu dữ liệu.
-Nhấn vào nút Xóa.

**Kết quả mong đợi:**

-Xóa kết quả đã Lưu, Đặt lại dữ trở về ban đầu.

**Kết quả quan sát:**

Đã kiểm chứng.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/ducanhwl/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
