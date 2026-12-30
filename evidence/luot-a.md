# Lượt A: review ngay trong hội thoại đã viết mã

Commit: dece20f. Chốt danh sách trước khi đọc kết quả lượt B.

| Mã | Tệp:dòng | Tái hiện | Thấy được | Mức độ |
|---|---|---|---|---|
| A1 | src/RoomsView.jsx:75-76 | Cho API trả 500 hoặc mất mạng khi mở màn Phòng họp | Báo lỗi tải đúng, nhưng ngay dưới có thêm "Không có phòng nào chứa được  người." (thiếu số). Nhập `abc` lúc API lỗi còn ra "chứa được abc người" và "Đang hiện tất cả phòng" dù không có phòng nào | Vừa, do commit này gây ra |
| A2 | src/RoomsView.jsx:76 | Nhập 400 chữ số 9 | In lại nguyên 400 chữ số trong câu báo; nghi tràn ngang màn hình điện thoại | Thấp, phần tràn mới chỉ đọc mã |
| A3 | src/RoomsView.jsx:14-38 | Đang có dữ liệu ngày 15/03, đổi sang 16/03 mà API lỗi 500 | Thẻ và khung giờ của ngày cũ vẫn nằm dưới ngày mới | Vừa, có từ trước commit |
| A4 | tests/rooms.test.js | Đọc test | Chỉ kiểm hàm lọc, không có test nào cho màn hình khi API lỗi hoặc không có phòng khớp; vì vậy A1 lọt | Thấp |

Đường sai đã chạy thật (React + jsdom, máy chủ thật, dữ liệu thật): để trống, toàn dấu cách, -1, 0, abc, 8.5, 8,5, +8, 1e1, 21 (không phòng khớp), 400 chữ số, API 500, mất mạng, API trả HTML, đổi ngày, xoá ngày.
Chỉ đọc mã: bố cục và tràn ngang trên điện thoại.
