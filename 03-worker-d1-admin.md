# 03 · Cloudflare Worker, D1 và admin

Tạo dự án mới thay vì can thiệp vào Worker đang phục vụ dự án khác. Dùng gói Free nếu phù hợp hạn mức, không bật gói trả phí tự động.

## A. Tạo Worker

1. Vào [Cloudflare Dashboard](https://dash.cloudflare.com/), mở Workers & Pages.
2. Chọn Create application. Chọn Worker đơn giản hoặc kết nối GitHub để triển khai từ repo.
3. Đặt tên riêng, ví dụ `my-web-admin`. Nếu kết nối GitHub, tên Worker phải trùng tên trong cấu hình Wrangler, chọn đúng thư mục chứa mã nguồn. Nếu kết nối Git cho dự án riêng, cần đưa cấu hình Wrangler không chứa bí mật vào repo của dự án; kho mẫu này giữ cấu hình triển khai ở máy.
4. Với ví dụ này, có thể tạo Worker cơ bản rồi mở trình sửa mã và thay mã bằng [worker.mjs](worker.mjs). Triển khai, mở `/health` trên URL workers.dev. Kết quả phải là JSON `{"ok":true}`.

## B. Tạo D1 (nếu cần lưu dữ liệu)

1. Vào phần D1 SQL database, tạo database mới cho dự án, ví dụ `my-web-db`.
2. Mở database → Console, chạy [schema.sql](schema.sql). Script có thể chạy lại; không xóa dữ liệu đã có.
3. Quay lại Worker → Bindings → Add binding → D1 database. Đặt tên binding **DB**, chọn đúng database. Triển khai bản cấu hình.
4. Mở `/api/message` trên URL Worker: có JSON chứa nội dung mẫu. Nếu chưa gắn D1, API trả 503.

CLI (tùy chọn): tham khảo `npx wrangler d1 create` và cấu hình như [wrangler.example.jsonc](wrangler.example.jsonc). Ở thư mục gốc, sao chép `wrangler.example.jsonc` thành `wrangler.jsonc`, thay database ID và tên Worker thật của dự án; không dùng ID ví dụ để deploy. Chạy `npx wrangler d1 execute my-web-db --local --file=schema.sql`; chỉ dùng `--remote` sau khi xác nhận đang ở database mới đúng mục đích.

## C. Trang admin

Trong Worker → Settings → Variables and Secrets, chọn Add và kiểu **Secret**. Đặt tên `ADMIN_TOKEN`, tự sinh chuỗi ngẫu nhiên mạnh ít nhất 32 ký tự. Không có token mặc định trong ví dụ. Không nhập token vào GitHub, Pages hoặc gửi chat. Deploy cấu hình.

- Mở Worker `/admin`. Đây là trang nhập token thủ công, không lưu token trên thiết bị; chỉ nội dung công khai có thể đọc không cần token.
- Nhập thông báo mới và token, lưu. Worker kiểm tra token phía máy chủ, kiểu dữ liệu và độ dài, rồi ghi D1.
- Kiểm tra `/api/message` hiển thị giá trị mới. Nếu ghép với website tĩnh, đổi `apiUrl` trong [app.js](app.js) sang endpoint HTTPS đó. Token không bao giờ xuất hiện trong website tĩnh.
- GET đọc nội dung công khai; PUT ghi yêu cầu token. Endpoint không cấp CORS ghi từ website khác. Dùng secret riêng của từng dự án.

Đây là mẫu học tập nhỏ, không phải hệ thống tài khoản nhiều người/dịch vụ thanh toán. Khi đưa vào hoạt động thực tế, bổ sung kiểm soát truy cập, giới hạn yêu cầu, nhật ký nghiệp vụ, quy trình thay token, sao lưu và kiểm thử lỗi. Không dùng dữ liệu nhạy cảm để thử.

Nguồn: [Tạo Worker với Dashboard](https://developers.cloudflare.com/workers/get-started/dashboard/) · [D1](https://developers.cloudflare.com/d1/get-started/) · [Secret](https://developers.cloudflare.com/workers/configuration/secrets/) · [Giới hạn](https://developers.cloudflare.com/workers/platform/limits/).
