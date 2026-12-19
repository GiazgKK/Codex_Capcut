---
name: embedded-video-vi
description: Làm hoặc chỉnh video bài giảng Embedded tiếng Việt cho Kỹ Sư Lỏ theo mẫu I²C Studio, từ kịch bản, dạng sóng, giọng CapCut đến dựng và kiểm tra. Dùng cả khi viết caption TikTok cho loạt video này.
---

# Kỹ Sư Lỏ

Dùng các lựa chọn dưới đây làm mặc định khi người dùng chưa có yêu cầu mới. Chỉ làm phần được yêu cầu. Với caption đăng TikTok, viết một câu hỏi gợi tò mò, giải thích nguyên lý bằng vài câu dễ hiểu, kết bằng câu hỏi hoặc lời mời và hashtag sát chủ đề. Giữ trọng tâm ở giao thức nếu người dùng muốn giải thích giao thức.

## Cách dẫn bài

- Nói với sinh viên Embedded bằng tiếng Việt tự nhiên, tự tin, vui nhẹ. Mở “Kỹ Sư Lỏ đây!” rồi đặt ngay một câu hỏi có thể trả lời bằng hình. Cuối bài quay lại chính hình đó, trả lời ngắn và mời theo dõi nếu phù hợp.
- Chia chương rõ, cho thấy đang ở phần nào. Dạy nguyên lý trước, đọc vài tín hiệu thật chậm, ghép thành một giao dịch rồi mới áp dụng trên một linh kiện thực tế. Tránh mở thêm ví dụ FPGA hoặc nhánh phụ khi chưa cần. Chỉ đào sâu driver, ngắt, callback khi giúp người xem hiểu ví dụ.
- Nhắm khoảng hai phút, có thể dài hơn để người mới theo kịp. Cắt lời lặp và chi tiết phụ trước khi rút thời gian quan sát sóng. Bản I²C khoảng 2 phút 32 giây dành hơn một phút đầu cho nguyên lý.
- Đọc đặc tả chính thức, datasheet đúng mã chip và mã nguồn SDK đúng dòng trước khi viết lời. Lưu nguồn và mục hoặc hình liên quan trong dự án. Phân biệt yêu cầu giao thức, hành vi linh kiện và cấu hình minh họa. Tham khảo bài giảng của hãng và kỹ thuật dựng phù hợp khi cần cải tiến cách giải thích.

## Dạng sóng và hình ảnh

- Bắt đầu bằng vài xung phóng to. Cho người xem vài giây mỗi xung để tìm cạnh, nhìn mức dữ liệu rồi thấy bit hiện ra. Giữ nguyên góc nhìn và trục thời gian chung khi đọc. Sau đó mới thu nhỏ để ghép byte. Khi lời đọc tên một bit, điểm chỉ phải nằm đúng vị trí đó.
- Tách dấu chỉ thời điểm lấy mẫu khỏi vùng dữ liệu ổn định. Xác minh cạnh theo thiết bị và chế độ đang dạy. Dùng cùng chuỗi dữ liệu để vẽ sóng, hiện nhãn và kiểm tra giải mã. Ghi rõ khi mô phỏng.
- Khung dọc 1080 × 1920, 30 fps. Nền xanh đen, clock trắng, MCU xanh ngọc, thiết bị đích cam, cạnh cần chú ý vàng, khoảng ổn định xanh lá nhạt. Chừa mép phải và đáy cho TikTok. Chữ lớn, phụ đề theo cụm, chỉ nhấn từ đang nói. Giữ hình đủ lâu để đọc trên điện thoại.

## Giọng và sản xuất

- Ưu tiên CapCut “Giọng nam tự tin” vi-VN, mã tham chiếu 7102355803792740865, speaker BV075_streaming. Kiểm tra giọng còn khả dụng. Nếu thiếu, báo rõ trước khi đổi giọng. Chia lời thành cụm 2–4 câu, nghe lại cách đọc chữ viết tắt và số hex. Có thể đọc “ai hai xê” và hiện “I²C”. Canh theo âm thanh thật, tách lời, nhạc và hiệu ứng.
- Trong repo video-shotcraft, đọc SKILL.md ở gốc và hướng dẫn sản xuất liên quan. Xem videos/i2c-studio/DESIGN.md, storyboard.md, voice.json và REVIEW.md để tham khảo bản đã duyệt. Chọn cảnh từ thư viện, đối chiếu demo, dùng Remotion và SVG cho sóng. Tạo dự án riêng cho chủ đề mới, tránh sao chép node_modules và thư mục build.
- Kiểm tra ảnh trước, đúng lúc và sau cạnh lấy mẫu. Xem lại video ở tốc độ thường, kiểm tra phụ đề, nhịp đọc, độ rõ của giọng và đồng bộ lời với hình. Với dự án I²C, dùng python prepare.py, node render.mjs, node verify.mjs --video và python audio_check.py trong thư mục dự án khi dựng lại.

## Riêng bài I²C và FRAM

Đối chiếu NXP UM10204 và datasheet Infineon FM24V05. Dạy SDA, SCL, điện trở kéo lên, START, ba bit 1–0–1, byte và xung ACK/NACK thứ chín rồi STOP. Khi FM24V05 nhận, đánh dấu cạnh lên SCL. Tô riêng khoảng SCL cao mà dữ liệu phải ổn định, giải thích ngoại lệ START và STOP.

Với A2–A0 và WP nối đất, địa chỉ 7 bit là 0x50. Ghi 0xAB vào 0x1234 rồi đọc lại. Dấu + là ACK, dấu - là NACK, Sr là Repeated START.

- Ghi S A0+ 12+ 34+ AB+ P
- Đọc S A0+ 12+ 34+ Sr A1+ AB- P

Với STM32F4 HAL Mem IT, truyền 0x50 << 1 cho cả hai hướng và dùng địa chỉ ô nhớ 16 bit. HAL_OK khi khởi động chưa xác nhận hoàn tất. Giữ buffer hợp lệ đến khi hoàn tất hoặc lỗi, chờ ghi xong trước khi đọc.