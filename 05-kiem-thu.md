# 05 · Kiểm thử và xử lý lỗi

## Trước khi chia sẻ

- Mở website ở điện thoại, máy tính, kiểm tra chữ Việt dài, không tràn ngang, nút dễ bấm.
- Kiểm tra các link thật, load dữ liệu, trạng thái rỗng, lỗi mạng và thử lại.
- Pages Actions báo deploy thành công; mở URL HTTPS thật thay vì chỉ kiểm code.
- Admin yêu cầu quyền ghi; sai token trả 401, không ghi D1. Dữ liệu sai trả 400; dữ liệu hợp lệ lưu được và trang công khai đọc được.
- D1 schema phải có trong database triển khai (local và remote là khác nhau).
- Kiểm tra biến môi trường, nhánh, tên Worker và binding ở đúng dự án.

| Hiện tượng | Kiểm tra |
|---|---|
| Pages 404 | Settings Pages, nhánh/thư mục, tên `index.html` |
| CSS/JS không tải | Đường dẫn tương đối, tên tệp phân biệt hoa thường, console |
| HTTPS chưa sẵn sàng | Bản ghi xung đột, trạng thái chứng chỉ |
| Worker 401 | Token đúng và chưa hết hạn; không công khai bí mật để debug |
| Worker 503 | Binding `DB`, schema D1, hạn mức Free, nhật ký |
| GitHub API 403 | Quyền repo, token hết hạn hoặc chính sách tổ chức |
| GitHub API 409/422 | SHA tệp thay đổi, validation; đọc lại trước khi thử |
| Bản cũ vẫn hiện | Kiểm tra Actions, thời điểm deploy, cache/version asset |

## Chạy test của BHH

```bash
node --test worker.test.mjs
```

Test chạy trên Node.js với SQLite cục bộ; kiểm tra các HTTP Request/Response của Worker giả lập, token, dữ liệu, SQL và lỗi binding. Không gửi yêu cầu thật, không thay đổi GitHub hoặc Cloudflare. Sau khi tự triển khai, kiểm tra lại bằng tài khoản và dữ liệu thử của chính bạn.

Nguồn: [Pages troubleshooting](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages) · [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/).
