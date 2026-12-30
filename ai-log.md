# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Toàn bộ đề bài, xem "Lời giao lần 1" bên dưới | Commit `dece20f` (lọc phòng theo số người), hai lượt review, commit `2ae3f05` (sửa lỗi), `answers.md` | Agent đã chạy: 34/34 test, build, Chromium trước và sau khi sửa (`evidence/`). Phần tôi tự chạy lại: _(Minh điền)_ |
| 2 | Câu yêu cầu review, xem "Lời giao lần 2". Lượt A: agent dùng ngay trong hội thoại đang làm | 4 phát hiện, `evidence/luot-a.md` | Agent chạy lại từng phát hiện trên `dece20f`: đúng cả 4. Phần tôi tự chạy lại: _(Minh điền)_ |
| 3 | Cùng câu ở lần 2, nguyên văn. Lượt B: agent gửi cho một phiên có ngữ cảnh trống | 6 phát hiện đúng và 1 góp ý, `evidence/luot-b.md` | Agent chạy lại từng phát hiện trên `dece20f`: 6 đúng, 1 không phải lỗi. Phần tôi tự chạy lại: _(Minh điền)_ |

### Lời giao lần 1

```text
2. Bối cảnh & Vấn đề
Dự án `starter-booking-app`: chị Linh cần lọc phòng theo số người (`ex10/docs/feature-request.md`). Nhóm đang cãi nhau có cần mở hội thoại mới để review không.
3. Quy tắc nghiệp vụ

* Cả hai lượt review soi cùng một commit, dùng cùng câu yêu cầu.
* Không lượt nào được sửa file.

4. Yêu cầu bài toán

1. Giao agent làm tính năng, commit.
2. Lượt A: ngay trong hội thoại đó, yêu cầu review. Lượt B: hội thoại mới, cùng lời yêu cầu.
3. Gộp phát hiện vào một bảng: lượt nào thấy, đã tự kiểm chưa, đúng hay sai.
4. So theo: số phát hiện đúng, số phát hiện sai, đường sai có được thử không, thời gian. Kết luận khi nào dùng cách nào.
5. Sửa các lỗi đã xác nhận.

Cần nộp: link một repo GitHub, không nộp tệp nén .zip. Repo đó là thư mục dự án bạn làm bài (chép từ `starter-booking-app`) sau khi làm xong, có đủ:

* Mã, tài liệu và các bảng mà mục 4 yêu cầu. Bảng chưa có tệp riêng thì ghi vào `answers.md`.
* `ai-log.md`: chép từ `ai-log.md` tôi gửi rồi điền.
* Thư mục `evidence/`: ảnh hoặc đoạn chép kết quả chạy lệnh.
```

### Lời giao lần 2 và 3 (agent soạn, dùng y hệt cho hai lượt)

```text
Review commit mới nhất (HEAD) của repo tại $HOME/mnt/ex10 trên máy người dùng (dùng công cụ device_bash để đọc và chạy lệnh). Commit này làm yêu cầu trong docs/feature-request.md; quy ước của dự án ở AGENTS.md.
Tìm lỗi thật: sai yêu cầu, sai hành vi, đường sai (để trống, số âm, chữ, số thập phân, số 0, không có phòng nào khớp, API lỗi), test thiếu. Với mỗi phát hiện ghi: tệp và dòng, cách tái hiện, kết quả thấy được, mức độ. Ghi rõ đường sai nào đã chạy thử thật và đường nào chỉ đọc mã.
Không sửa, không tạo, không xóa tệp nào trong repo. Cần chạy thử hay build thì chép sang một thư mục tạm riêng ngoài repo.
```

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: bản đầu của agent (`dece20f`) thêm câu "Không có phòng nào chứa được … người" nhưng quên trường hợp API lỗi. Khi đó màn hình vừa báo không tải được, vừa báo "Không có phòng nào chứa được  người." 30/30 test vẫn đạt vì test chỉ kiểm hàm lọc.
- Phát hiện bằng cách nào: cả hai lượt review cho API trả 500 và mất mạng rồi đọc màn hình. Sau đó chạy lại bằng Chromium: `evidence/truoc-api-loi.png`.
- Đã xử lý và kiểm lại ra sao: viết test màn hình trước, chạy trên mã cũ thấy đỏ 3/4 (`evidence/test-man-hinh-tren-ma-cu.txt`), sửa `src/RoomsView.jsx`, chạy lại 34/34 đạt (`evidence/test-sau-khi-sua.txt`) và chụp lại màn hình (`evidence/sau-api-loi.png`).
