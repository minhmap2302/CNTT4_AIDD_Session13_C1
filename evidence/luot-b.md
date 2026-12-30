# Lượt B: review ở ngữ cảnh mới

Bản rút gọn báo cáo của lượt B. Commit `dece20f`, 77 giây, chạy lúc lượt A đang làm. Phiên này chỉ nhận câu yêu cầu review, không thấy hội thoại viết mã.

Cách kiểm của lượt B: chép HEAD và HEAD~1 ra thư mục tạm, chạy test (30/30) và build, nạp giao diện vào jsdom nối với máy chủ thật, chạy cùng kịch bản trên cả hai commit để tách lỗi mới và lỗi có sẵn.

| Mã | Tệp:dòng | Phát hiện | Mức độ lượt B ghi |
|---|---|---|---|
| B1 | src/RoomsView.jsx:75-76 | API lỗi (500, mất mạng, HTML) mà vẫn báo "Không có phòng nào chứa được … người"; API trả `[]` cũng vậy | Trung bình, lỗi mới |
| B2 | tests/rooms.test.js | Không test nào chạm tới RoomsView nên 30/30 vẫn đạt dù có B1 | Thấp |
| B3 | src/RoomsView.jsx:14-15, 25-27 | Đổi ngày mà API lỗi thì vẫn hiện lịch ngày cũ. Tắt máy chủ, đổi sang 16/03: Phòng Mai ghi "Còn trống cả ngày" dù đã đặt 14:00–15:30 | Trung bình, có sẵn |
| B4 | src/RoomsView.jsx:26 | Lỗi mạng hiện nguyên văn "Failed to fetch", "Unexpected token '<'" | Thấp, có sẵn |
| B5 | src/RoomsView.jsx:7, src/App.jsx:46 | Bộ lọc mất khi chuyển tab; lượt B ghi rõ "không coi là sai yêu cầu" | Tùy chọn sản phẩm |
| B6 | src/RoomsView.jsx:76 | Nhập 400 chữ số thì in lại cả 400; có thể tràn ngang, chưa xem bố cục | Rất thấp |
| B7 | src/RoomsView.jsx | API trả `{}` thì `rooms.filter` ném lỗi, trắng màn hình; máy chủ hiện tại không trả dạng này | Chỉ đọc mã, có sẵn |

Đường sai đã chạy thật: để trống, toàn dấu cách, -1, `-`, 0, abc, `8 người`, 1e1, +8, `８`, 8.5, `8,5`, 8.0, 21, 400 chữ số, API 500, mất mạng, HTML, `[]`, tắt máy chủ rồi đổi ngày, xoá ngày.
Chỉ đọc mã: bố cục CSS, trình đọc màn hình, API trả chậm, API trả `{}`.
