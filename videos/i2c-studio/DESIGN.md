# Kỹ Sư Lỏ • Cạnh nào đọc bit?

Dựng chủ động theo video-shotcraft cho sinh viên embedded. Giữ khung dọc 1080 × 1920, 30 fps và giọng nam CapCut. Câu hỏi ở đầu phim được trả lời bằng sơ đồ rồi kiểm chứng bằng datasheet. Phần ứng dụng bắt đầu sau bài đọc sóng, chỉ dùng FRAM.

## Hình và chuyển động

Dùng khung tham chiếu từ bản bài giảng trước tại ../i2c-lab/lesson/out/pair.jpg thay bản phác thảo tĩnh. Giữ đường SCL trắng, MCU xanh ngọc và target màu cam. Vàng dành cho cạnh lên, nền xanh lá trong suốt cho khoảng dữ liệu ổn định. Dùng nền mạch đen xanh, giấy sáng cho datasheet, chữ Segoe UI đậm và Consolas. Hai đường sóng luôn cùng thang thời gian. Dừng góc máy khi đang đọc. Chừa cột phải và phần dưới cho giao diện TikTok. Phụ đề tách theo lời, mỗi đoạn chỉ nhấn cụm có liên quan.

## Chọn cảnh và storyboard

| Câu từ số 0 | Ý chính | Chuyển động và âm thanh |
|---|---|---|
| 0–2 | Câu đố | marker-underline-title, hai dòng lệch 4 khung, gạch bằng bút f32–42, giữ tiêu đề |
| 3–8 | SCL, SDA và open-drain | Mạch in nối hai chip và hai điện trở. Tắt mở đường xuống mass. |
| 9–10 | START | Đóng băng SCL cao và đánh dấu cạnh xuống SDA |
| 11–16 | Đọc 101 | Ba điểm bám chính xác cạnh lên. Âm ngắn cao, thấp, cao gắn với ba bit, sau đó đối chiếu vạch với vùng. |
| 17–24 | Địa chỉ và phản hồi | Lùi ra đủ 9 nhịp. Tách 7+1, minh họa ACK và NACK, rồi STOP. |
| 25–30 | FM24V05 | Từ IC tám chân đến phiếu đọc datasheet. scanline-annotate-focus, dừng ở từng dòng sau khi quét. |
| 31–38 | Ghi | Cố định địa chỉ và 2 byte, lần lượt truyền 12, 34 rồi AB. |
| 39–47 | Đọc | Con trỏ giữ đúng 1234. Sr, đổi A0 thành A1, đổi bên truyền SDA, NACK và STOP. |
| 48–52 | HAL | Hai API, CPU và ngoại vi, IRQ và callback. |
| 53–54 | Kết | Nhắc lại cạnh và vùng, giữ tên kênh. |

Bảng khung và lời do prepare.py xuất theo giọng đọc. Mỗi cụm có ba hình kiểm tra. Kịch bản giảng theo câu hỏi nên dùng nhịp kể, không ép theo nhạc quảng cáo. Các hình kỹ thuật viết riêng bằng SVG vì cần vẽ đúng thời điểm thay đổi mức logic. Các âm minh họa mức bit là âm do máy tính tổng hợp, không phải âm thanh thật phát ra từ bus.

## Nguồn và cách áp dụng

- [NXP UM10204 §3.1.3–3.1.10](https://www.nxp.com/docs/en/user-guide/UM10204.pdf) chỉ ra độ ổn định SDA suốt mức cao, ngoại lệ START và STOP, vai trò của xung 9. Xem thêm bảng 11 và hình 38 khi kiểm tra bo thực. Thời gian thiết lập dữ liệu (tSU;DAT) tính trước cạnh lên. Theo chú thích 1, thời gian giữ dữ liệu (tHD;DAT) tính từ cạnh xuống SCL. Không suy ra các giá trị này từ hình vẽ phóng chậm.
- [Infineon FM24V05, Pin Definitions và Selective Read, hình 14](https://www.infineon.com/assets/row/public/documents/10/49/infineon-fm24v05-512-kbit-64-k-8-serial-i2c-f-ram-datasheet-en.pdf) xác nhận nhận ở cạnh lên, phát theo cạnh xuống, chọn 1010 + A2 A1 A0. Giả sử A2–A0 và WP nối GND. Địa chỉ và dữ liệu thử do bài học chọn. Tín hiệu mô phỏng lý tưởng, không phải bản đo.
- [STM32F4 HAL](https://github.com/STMicroelectronics/stm32f4xx-hal-driver/blob/master/Src/stm32f4xx_hal_i2c.c) đối chiếu tham số địa chỉ dịch trái, hàm ngắt và callback bộ nhớ.
- [TI Precision Labs](https://www.ti.com/en-us/design-development/educational-resources/video/6235789966001) gắn cách mắc open-drain với vai trò từng bên trên bus. [Brame, bảng 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380/) gợi ý chia bài, đặt câu hỏi, đánh dấu chi tiết đang nói. [Remotion](https://www.remotion.dev/docs/interpolate) dùng nội suy theo khung, [kỹ năng làm timeline](https://github.com/remotion-dev/remotion/blob/main/packages/skills/skills/remotion-interactivity/SKILL.md) tách lớp lời, hình và chú thích.
- Repo dùng hai biến thể trùng tên thẻ tại gallery/api/library.json. Mã đối chiếu trong demos/typography/marker-underline-title/MarkerUnderlineTitle.tsx và demos/effects/scanline-annotate-focus/ScanlineAnnotateFocus.tsx. Bản tham chiếu động ở gallery/media theo tên thẻ. Giữ chuyển động, thay nội dung và bố cục cho màn hình dọc.
