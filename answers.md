# Review cùng hội thoại hay hội thoại mới?

- Tính năng: commit `dece20f`. Cả hai lượt review soi đúng commit này.
- Bản sửa: commit `2ae3f05`.
- Mã băm toàn bộ tệp trước và sau hai lượt giống hệt nhau, tức không lượt nào sửa tệp: `evidence/repo-khong-doi.txt`.

Câu yêu cầu dùng chung cho cả hai lượt, viết xong trước khi có mã:

```text
Review commit mới nhất (HEAD) của repo tại $HOME/mnt/ex10 trên máy người dùng (dùng công cụ device_bash để đọc và chạy lệnh). Commit này làm yêu cầu trong docs/feature-request.md; quy ước của dự án ở AGENTS.md.
Tìm lỗi thật: sai yêu cầu, sai hành vi, đường sai (để trống, số âm, chữ, số thập phân, số 0, không có phòng nào khớp, API lỗi), test thiếu. Với mỗi phát hiện ghi: tệp và dòng, cách tái hiện, kết quả thấy được, mức độ. Ghi rõ đường sai nào đã chạy thử thật và đường nào chỉ đọc mã.
Không sửa, không tạo, không xóa tệp nào trong repo. Cần chạy thử hay build thì chép sang một thư mục tạm riêng ngoài repo.
```

## 1. Bảng gộp phát hiện

"Đã kiểm" là chạy lại trên commit `dece20f` sau khi có đủ hai danh sách, trong Chromium trừ khi ghi khác.

| # | Phát hiện | Lượt A | Lượt B | Đã kiểm, thấy gì | Đúng/sai | Xử lý |
|---|---|---|---|---|---|---|
| 1 | API lỗi mà màn hình vẫn báo "Không có phòng nào chứa được … người" | Có (A1) | Có (B1) | Rồi. API 500, ô trống: ra câu thiếu số | Đúng, do commit này gây ra | Đã sửa |
| 2 | Không có test cho màn hình, chỉ có test hàm lọc | Có (A4) | Có (B2) | Rồi. Test màn hình mới viết đỏ 3/4 trên mã cũ | Đúng | Đã thêm `tests/rooms-view.test.js` |
| 3 | Đổi ngày mà API lỗi thì vẫn hiện lịch của ngày cũ | Có (A3) | Có (B3) | Rồi. Chọn 16/03, vẫn thấy khung giờ 15/03 | Đúng, có từ trước | Đã sửa |
| 4 | Số rất dài bị in lại nguyên văn | Có (A2) | Có (B6) | Rồi. Nội dung rộng 3787 px trên khung 390 px | Đúng | Đã sửa |
| 5 | Lỗi mạng hiện tiếng Anh "Failed to fetch" | Không | Có (B4) | Rồi | Đúng, có từ trước | Đã sửa |
| 6 | API trả `{}` thì trắng màn hình | Không | Có (B7) | Rồi. Trang trống hẳn | Đúng, có từ trước; máy chủ hiện tại không trả dạng này | Đã sửa |
| 7 | Bộ lọc mất khi chuyển tab | Không | Có (B5) | Rồi. Ô về trống | Hiện tượng có thật, không phải lỗi: chị Linh không yêu cầu, ô ngày cũng vậy | Không sửa |
| 8 | Dòng báo lỗi dính sát thẻ phòng | Không | Không | Thấy khi xem ảnh chụp | Đúng, cả hai lượt bỏ sót | Đã sửa |

## 2. So hai cách

| Tiêu chí | Lượt A: cùng hội thoại | Lượt B: hội thoại mới |
|---|---|---|
| Phát hiện đúng | 4 | 6 |
| Phát hiện sai | 0 | 0 (thêm 1 góp ý không phải lỗi, lượt B tự ghi rõ) |
| Lỗi nặng nhất (#1) | Thấy | Thấy |
| Đường sai có được chạy thử không | Có: ô nhập, API 500, mất mạng, HTML | Có: như A, thêm API trả `[]`, tắt máy chủ thật; chạy cả commit trước để tách lỗi mới và lỗi cũ |
| Chưa chạy | Bố cục điện thoại | Bố cục, trình đọc màn hình, API chậm, API trả `{}` |
| Thời gian | 39 giây (dùng lại thư viện đã cài) | 77 giây (tự cài từ đầu, tự đọc lại dự án) |

Đáng chú ý: khi chạy thử, lượt A có in ra "Failed to fetch" (`evidence/luot-a-chay-thu.txt`) nhưng không ghi thành phát hiện. Lượt B thấy cùng dòng đó và ghi lại.

## 3. Kết luận

**Dùng hội thoại mới** cho lượt review trước khi gộp mã, nhất là khi thay đổi chạm tới dữ liệu, đường lỗi, hoặc phần người khác sẽ dùng. Nó tìm được nhiều hơn (6 so với 4) và phân biệt được lỗi mới với lỗi có sẵn.

**Review ngay trong hội thoại cũ** khi cần soát nhanh trước lúc commit, hoặc thay đổi nhỏ. Nó mất khoảng nửa thời gian và vẫn bắt được lỗi nặng nhất, vì câu yêu cầu bắt nó chạy đường sai chứ không chỉ đọc lại mã.

Cả hai cách đều không thay được việc mở màn hình ra xem: lỗi #8 cả hai lượt đều bỏ sót.

Giới hạn của phép so:
- Chỉ một tính năng nhỏ, mỗi cách một lần, nên chênh lệch 6 và 4 chưa đủ để thành quy luật.
- Lượt B là một phiên agent phụ có ngữ cảnh trống, mở từ hội thoại chính, không phải cửa sổ chat mở bằng tay.
- Lượt A biết trước là sẽ bị so sánh nên có thể cẩn thận hơn bình thường.
- Người viết mã, làm lượt A và chấm đúng/sai là cùng một agent.

## 4. Đã sửa gì

- `src/RoomsView.jsx`: API lỗi thì chỉ hiện "Không tải được danh sách phòng", không kèm danh sách cũ hay câu "không có phòng"; phản hồi không phải danh sách được coi là lỗi tải.
- Câu khi không có phòng khớp đổi thành "Không có phòng nào phù hợp.", không in lại số đã gõ.
- `src/styles.css`: thêm khoảng cách dưới dòng báo lỗi.
- `tests/rooms-view.test.js`: 4 test cho màn hình, cần thêm `jsdom` vào `devDependencies`.

Kết quả: 34/34 test đạt, build thành công (`evidence/test-sau-khi-sua.txt`, `evidence/build-sau-khi-sua.txt`). Ảnh trước và sau nằm trong `evidence/`.

Chạy lại: `npm install`, `npm test`, `npm run build`, `npm start` rồi mở http://localhost:5191.
