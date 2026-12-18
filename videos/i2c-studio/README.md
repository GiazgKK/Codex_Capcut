# I²C • Cạnh nào đọc bit?

Dự án Remotion cho Kỹ Sư Lỏ. Bản phát hành gồm I2C.mp4 và I2C-no-music.mp4. Cả hai đã có chữ tô màu. Khi đăng, tắt track phụ đề rời nếu ứng dụng tự nạp I2C.srt.

| Mốc gần đúng | Nội dung |
|---|---|
| 00:00 | Câu đố cạnh lên hay giữa xung, bus hai dây, open-drain |
| 00:21 | START và ba xung đầu 1, 0, 1 |
| 00:45 | Ghép byte, bit hướng, ACK, NACK và STOP |
| 01:05 | Tra thông số FM24V05 và ghi 0xAB vào 0x1234 |
| 01:44 | Đặt con trỏ, Repeated START và đọc lại |
| 02:09 | STM32F4 HAL, ngắt và callback |
| 02:25 | Trả lời câu đố |

Xem DESIGN.md để tra nguồn chính thức, lý do chọn cách minh họa và cách áp dụng hai thẻ chuyển động. storyboard.md có mốc khung hình. Vạch vàng ở cạnh lên mô tả việc FRAM nhận dữ liệu, vùng xanh là khoảng dữ liệu hợp lệ. Câu hỏi mở đầu được trả lời cho FM24V05. Không suy rộng thành quy định về thời điểm lấy mẫu bên trong mọi bộ thu. Xung vuông là mô phỏng số, không phản ánh dạng cạnh RC, tần số hoặc thời gian thiết lập thực trên bo. S và P là START và STOP. Sr là Repeated START. A và N ở xung 9 là ACK và NACK.

Ví dụ giả định A2, A1, A0 và WP nối GND. Với STM32F4 HAL dùng 0x50 dịch trái cho cả ghi và đọc, thư viện điều khiển bit hướng. Không truyền 0xA1 vào tham số DevAddress để yêu cầu đọc. Phiếu datasheet là bản diễn giải tiếng Việt. Mã example.c chưa chạy trên phần cứng. Chỉ thử ở nơi có thể ghi đè 0x1234, với đúng cấu hình CubeMX và giao thức của chip. Khi timeout, cần kết thúc an toàn trước khi dùng lại bộ đệm.

## Dựng lại

Trên Windows dùng Node 22, Chrome, FFmpeg và FFprobe trên PATH, Python 3.13 với NumPy. Phông hệ thống là Segoe UI và Consolas. Sau khi clone, chạy `python prepare.py` trong thư mục này để tạo ba lớp âm thanh trong `public/sound` và phụ đề `out/I2C.srt`. Giọng đọc dùng CapCut Giọng nam tự tin, gồm 20 MP3. Để thay lời, cập nhật file theo số trong voice và mốc mili giây trong voice.json. Không cần kết nối CapCut khi dùng lại các tệp này.

```powershell
npm.cmd install
python prepare.py
npm.cmd run studio
```

Sau khi xem, dừng Studio hoặc dùng cửa sổ khác để xuất.

```powershell
npm.cmd run render
node verify.mjs --video
python audio_check.py
```

Nếu cần đường dẫn Chrome khác, đặt biến REMOTION_BROWSER_EXECUTABLE. Có thể dùng npm.cmd run render -- --audio --reuse để ghép lại từ hình có sẵn khi bundle và hình không đổi. src/Film.tsx và src/workbench.ts dùng chung lịch, mỗi cảnh và phụ đề có thể chỉnh riêng trong Workbench. Khi thêm câu cần chỉnh chỉ số trong src/Film.tsx, src/Scope.tsx và prepare.py. Để liên kết vào video-shotcraft, từ gốc repo chạy node workbench/scripts/open.mjs videos/i2c-studio.

Mã dựng thích nghi từ video-shotcraft theo Apache-2.0, bao gồm nét bút từ MarkerUnderlineTitle, khung quét từ ScanlineAnnotateFocus và hàm trễ trong src/motion.ts. Xem LICENSE cùng danh mục hiệu ứng âm thanh trong public/audio/sfx. Nhạc nền và âm đọc bit tạo bằng code trong prepare.py.
