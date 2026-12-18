# Kiểm tra độc lập · Kỹ Sư Lỏ · I²C

Ngày 18/12/2026. **Chưa phát hiện lỗi kỹ thuật buộc phải dựng lại.** Có hai chỗ chữ nhỏ và một hiệu ứng âm thanh dễ bị lời đọc lấn át. Số khung tính từ 0.

## Nội dung và hình ảnh

- **P1–P4, F1–F3, C1–C2 ✓** Câu đố f95 dẫn đến bài đọc 101 ở f890–1284. Vạch vàng chỉ cạnh lên, vùng xanh chỉ toàn bộ thời gian SCL cao. Đáp án f4415 giới hạn việc nhận ở cạnh lên cho FM24V05, phù hợp với [mô tả chân SCL của Infineon](https://www.infineon.com/assets/row/public/documents/10/49/infineon-fm24v05-512-kbit-64-k-8-serial-i2c-f-ram-datasheet-en.pdf). [NXP UM10204 §3.1.3–4](https://www.nxp.com/docs/en/user-guide/UM10204.pdf) yêu cầu SDA ổn định trong pha cao khi truyền bit. START, STOP và START lặp thể hiện riêng ở f797, 1888, 3388.
- **F3, D1–D5 ✓** f1470–1792 tách 7 bit địa chỉ, bit R/W và phản hồi ở xung 9. f2486–3838 cho thấy 0x50, A0/A1, gửi 12 trước 34, đọc lại AB, MCU nhả SDA để NACK rồi STOP. Các giá trị là ví dụ. Phiếu f2134–2420 tóm tắt datasheet bằng tiếng Việt. Không thấy dữ liệu cá nhân hay khóa truy cập.
- **B1–B4, R1–R4, P1, P4 ✓** Đã xem 60 mẫu trong `out/qa/final-01.jpg` đến `final-05.jpg` theo 20 cảnh của storyboard. Hai bản đều dài 4.561 khung, 1080 × 1920, 30 fps, 152,033 giây. Sau khi chip dừng ở f4488, tên kênh còn hơn 2 giây. Hình gốc và hình nhập Workbench trùng SHA-256 tại f1022, 2440, 3940.
- **S1–S6, P2 ✓ có điều chỉnh.** Đã đối chiếu hai thẻ, khóa cùng tên trong Gallery, hai demo TSX và mẫu MP4 kèm ảnh ghép. `marker-underline-title` giữ độ trễ 4 khung và nét bút f32–42. `scanline-annotate-focus` quét đều f2087–2161, qua từng hàng rồi mới thu góc và gõ nhãn. Bản dọc bỏ bộ đếm và con trỏ của demo.
- **V1–V4, Q1–Q10, C3.** Máy nhìn thẳng, đường sóng liên tục, chữ và màu phân vai rõ. f592 không còn chạm nhãn như ảnh thử `idle.png`. f422 minh họa một điện trở trên SDA. DESIGN dự kiến vẽ cả hai. Khi dùng làm hướng dẫn đấu mạch, cần nhắc cả SCL và SDA đều cần kéo lên. Các tiêu chí quay 3D và kết phim quảng cáo không áp dụng.
- **F3, Q11.** f3904–4052 dành 6,57 giây cho hai lệnh HAL. Chú thích yêu cầu chờ ghi xong. `example.c` thực hiện bước chờ qua trạng thái TX_DONE và giữ buffer đến callback. f4329 minh họa dữ liệu đã nhận. Chưa chạy trên bo thật.

## Âm thanh

- **A1–A9, âm thanh S1–S5.** Hai MP4 có cùng SHA-256 của luồng H.264 với `out/qa/visual.mp4`. Đối chiếu AAC với ba đường tiếng bằng `audio_check.py` ở 12 kHz cho hệ số lời/hiệu ứng/nhạc 1,00/0,87/0,92 và 1,00/0,87/0,00. Cả 55 đoạn có tín hiệu lời. Độ lệch tại f8, 970, 2200, 3480, 4300 đều 0 ms. Đỉnh mẫu sau đổi tần số lần lượt −1,93 và −2,08 dBFS. Bài giảng theo nhịp lời, không dùng nhịp cắt quảng cáo.
- **A7, A10.** SHA-256 của mẫu bút Freesound 321137 khớp hồ sơ CC0 của elliott.klein. Các âm cao–thấp–cao f901, 986, 1099 được tổng hợp để diễn giải bit. Các âm chuyển chương cũng do mã tạo, nằm ngoài quy ước ưu tiên Freesound.

## Mức độ và giới hạn

- **Cần sửa ngay.** Chưa thấy lỗi cản trở sử dụng trong các mẫu đã kiểm tra.
- **Nhẹ · Q11.** Đo vùng sáng trên khung gốc cho thấy số thứ tự xung ở f1470 cao khoảng 27 px và dòng phụ đề đầu ở f3904 khoảng 54 px, dưới mốc 32 và 56 px. Nên tăng cỡ số và rút ngắn phụ đề HAL khi cập nhật. Có thể dừng hình để chép mã.
- **Nhẹ · A6.** Tiếng bút f32 thấp hơn tổng lời và nhạc khoảng 23 dB RMS trong 340 ms. Nên nghe thử bằng loa điện thoại trước khi tăng âm.
- **Chưa xác minh · A6, P3.** Phép đo xác nhận có giọng và hiệu ứng trong bản mã hóa. Chưa nghe trực tiếp để đánh giá phát âm, độ tự nhiên, danh tính giọng nam CapCut hay độ rõ từng âm. Không có lịch sử duyệt chỉnh sửa để kiểm tra. Lấy mẫu ba khung mỗi cảnh chưa loại trừ lỗi thoáng qua giữa các mẫu.
