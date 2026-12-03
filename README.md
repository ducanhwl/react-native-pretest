--ỨNG DỤNG GHI NHỚ NHANH--
=========================

MỤC ĐÍCH
--------
Component React cho phép người dùng nhập nội dung, lưu lại và hiển thị
nội dung đã lưu.


CÁC Ý CHÍNH
-----------
- Quản lý 2 state: inputValue (nội dung đang nhập) và savedContent
  (nội dung đã lưu).
- Hằng số EMPTY_MESSAGE = "Chưa lưu nội dung" hiển thị khi chưa có gì
  được lưu.
- Có 3 hành động chính: nhập liệu, lưu, xóa.
- Nội dung khi lưu được chuẩn hoá bằng .trim() để loại bỏ khoảng trắng
  thừa ở đầu và cuối.
- Khung kết quả hiển thị theo biểu thức: savedContent || EMPTY_MESSAGE.


LUỒNG XỬ LÝ
-----------
1. Nhập liệu
   - Người dùng gõ vào ô input.
   - Sự kiện onChange gọi setInputValue(e.target.value).
   - inputValue cập nhật, component re-render, ô input hiển thị đúng
     ký tự vừa gõ.
   - savedContent chưa thay đổi - nội dung đang gõ chỉ là bản nháp.

2. Bấm nút "Lưu"
   - Gọi handleSave.
   - Lấy inputValue, cắt khoảng trắng hai đầu bằng .trim().
   - Gán kết quả cho savedContent -> khung kết quả hiển thị nội dung
     đã lưu.
   - Gán lại inputValue = trimmed -> ô input được chuẩn hoá.
   - Nếu nội dung sau trim là rỗng (""), khung kết quả hiển thị lại
     EMPTY_MESSAGE.

3. Bấm nút "Xóa"
   - Gọi handleClear.
   - Reset inputValue = "" -> ô input trống.
   - Reset savedContent = "" -> khung kết quả hiển thị EMPTY_MESSAGE.

4. Hiển thị kết quả
   - Dùng biểu thức savedContent || EMPTY_MESSAGE.
   - savedContent khác rỗng -> hiển thị nội dung.
   - savedContent rỗng -> hiển thị "Chưa lưu nội dung".


