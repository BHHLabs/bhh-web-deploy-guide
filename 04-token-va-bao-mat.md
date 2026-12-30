# 04 · GitHub token và bảo mật

Có hai cách lưu nội dung website: D1 qua API (sửa ngay, không cần Pages triển khai lại), hoặc cập nhật tệp JSON trên GitHub rồi chờ Pages triển khai. Ví dụ trong repo này dùng D1; dưới đây là cách thiết lập GitHub cho dự án cần ghi JSON, không phải tính năng đã tích hợp trong Worker mẫu.

## Nếu admin cần sửa một tệp JSON GitHub

1. GitHub → ảnh đại diện → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
2. Chọn Resource owner đúng tài khoản; chỉ cấp quyền cho **repo dự án mới**.
3. Repository permissions: **Contents: Read and write** khi cần tạo/sửa tệp thông thường. Không cấp quyền Actions, Administration hoặc quyền ghi workflow nếu nghiệp vụ không cần.
4. Chọn ngày hết hạn; lưu token bằng chức năng Secret của Worker, ví dụ tên biến `GITHUB_TOKEN`. Token không dùng thay mật khẩu admin.
5. Worker gọi GitHub Contents API từ phía máy chủ trong phạm vi tệp được cho phép. Khi sửa tệp đã có, đọc SHA hiện tại trước, gửi SHA cùng nội dung base64 UTF-8; xử lý 409/422, không ghi đè dữ liệu người khác.
6. Sau khi GitHub trả kết quả thật, báo trạng thái commit; trang Pages có thể cần vài phút để cập nhật.

Khi token hết hạn: tạo token mới ở GitHub → cập nhật Secret `GITHUB_TOKEN` của đúng Worker → triển khai → kiểm tra thao tác không phá dữ liệu → thu hồi token cũ. Không đăng ảnh token hay gửi qua chat. Nếu lộ token, thu hồi ngay; xóa tệp khỏi repo không đủ vì lịch sử commit vẫn giữ bản cũ.

## Checklist bảo mật

- Mỗi dự án một secret và database, quyền tối thiểu. Không nhúng mật khẩu, token, ID riêng tư vào frontend hay README.
- Chặn ghi chưa xác thực; xác thực đầu vào server, bind tham số SQL. Không dựng câu SQL từ trường do người dùng nhập.
- Xác minh Origin khi thao tác ghi từ trình duyệt; dùng HTTPS. CORS không thay cho xác thực.
- Không sử dụng cookie đăng nhập trong mẫu đơn giản; nếu triển khai phiên đăng nhập, cần Secure, HttpOnly, SameSite, CSRF, thời hạn và thu hồi phiên.
- Giới hạn tần suất theo nghiệp vụ. Không ghi thông tin xác thực trong log.
- Bản ghi công khai phải thực sự được phép công khai. Không đưa file nhạc, ảnh hoặc nội dung của bên khác lên khi chưa có quyền.
- Không dùng API ngân hàng không chính thức hoặc thu thập OTP/mật khẩu của người dùng.

Nguồn: [Fine-grained PAT](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) · [REST Contents API](https://docs.github.com/en/rest/repos/contents) · [Cloudflare Secrets](https://developers.cloudflare.com/workers/configuration/secrets/).
