# 01 · Xuất bản website bằng GitHub Pages

## Chuẩn bị

Tạo tài khoản GitHub. Chọn một repo công khai mới, ví dụ `my-web-demo`. Đặt tên tệp chính là `index.html`. Tách CSS, JavaScript và dữ liệu JSON thành tệp riêng để dễ sửa. Ví dụ hoàn chỉnh nằm ở [demo.html](demo.html) (đổi tên thành index.html trong dự án riêng), style.css, app.js và message.json.

## Tạo và kiểm tra

1. Mở GitHub → New repository; đặt tên riêng, chọn Public nếu muốn công khai.
2. Tạo hoặc tải các tệp `index.html`, `style.css`, `app.js`, `message.json`.
3. Để tránh lỗi đường dẫn trên website dự án, dùng `./style.css`, `./app.js` và `./message.json` thay cho đường dẫn tuyệt đối `/style.css`.
4. Nếu các tệp nằm ở gốc main, vào **Settings → Pages → Build and deployment**, chọn xuất bản từ nhánh main và thư mục gốc. Với bộ mẫu này, chọn main và thư mục gốc `/ (root)`.
5. Theo dõi Actions đến khi deployment thành công. Mở URL Pages mà GitHub hiển thị.

Website dự án thường có dạng `https://OWNER.github.io/REPO/`. Trang profile có thể dùng repo `OWNER.github.io`. Không đặt tên miền ở hai repo khác nhau cùng lúc.

## Cập nhật

Sửa tệp, commit rồi đợi Pages triển khai. Kiểm tra bản mới thực sự xuất hiện; khi CSS hoặc JS thay đổi có thể thêm phiên bản query `?v=2` nhất quán với các tham chiếu.

## Lưu ý

- Pages là website công khai, kể cả một số gói cho phép lấy nguồn từ repo riêng tư. Không đưa tệp chứa bí mật vào thư mục phát hành.
- Không chạy PHP, Node server hay MySQL tại GitHub Pages. Dùng backend phù hợp nếu cần đăng nhập hoặc ghi dữ liệu.
- Không xem thay đổi đã hoàn thành khi chỉ có commit; cần kiểm tra deployment và URL.

Nguồn: [Tạo Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Chọn nguồn xuất bản](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
