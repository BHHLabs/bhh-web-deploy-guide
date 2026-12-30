# BHH Web Deploy Guide 🌱

**Hướng dẫn tiếng Việt dành cho người mới:** tạo website tĩnh, dùng tên miền riêng và triển khai trang quản trị với Cloudflare Workers; bắt đầu bằng các gói miễn phí, không cần VPS.

Tác giả: **Bùi Hữu Hùng · BHH Labs** | Cập nhật: 31/12/2026 | [Profile BHH Labs](https://bhh.io.vn/)

## Chọn đường đi

| Bạn muốn | Công cụ | Bắt đầu ở đâu |
|---|---|---|
| Profile, portfolio, tài liệu, cẩm nang cộng đồng | GitHub Pages + HTML/CSS/JS | [01 · Xuất bản website](01-github-pages.md) |
| Tạo website không cần GitHub | Cloudflare Pages Direct Upload | [06 · Upload trực tiếp Cloudflare](06-khong-can-github.md) |
| Gắn tên miền và HTTPS | Cloudflare DNS + GitHub Pages | [02 · DNS và HTTPS](02-ten-mien-https.md) |
| Admin, API, dữ liệu lưu chung | Cloudflare Workers + D1 | [03 · Worker và D1](03-worker-d1-admin.md) |
| Cho admin cập nhật JSON trong GitHub | Worker + GitHub API | [04 · GitHub token và bảo mật](04-token-va-bao-mat.md) |
| Kiểm tra khi web, HTTPS hoặc admin lỗi | Nhật ký, checklist | [05 · Kiểm thử và xử lý lỗi](05-kiem-thu.md) |

## Kiến trúc mẫu

```text
Người xem ── HTTPS ── GitHub Pages / Cloudflare Pages (HTML/CSS/JS)
                          │ GET dữ liệu công khai
                          ▼
                      Cloudflare Worker ── D1
                          ▲
                      Admin ── xác thực bí mật
```

- GitHub Pages chỉ phục vụ tệp tĩnh; PHP/MySQL không chạy trực tiếp trên Pages.
- D1 là cơ sở dữ liệu SQL của Cloudflare. Chỉ cần nếu dữ liệu phải được lưu chung.
- Mỗi dự án dùng Worker, database và secret riêng. Không chia sẻ secret với website công khai.

## Tự thử

**Website tĩnh:** mở [demo.html](demo.html) cùng style.css, app.js và message.json; nếu dùng bộ mẫu này cho website riêng, đổi demo.html thành index.html. Chạy từ thư mục gốc bằng `python -m http.server 8000`, mở `http://localhost:8000/` để đọc hướng dẫn hoặc `http://localhost:8000/demo.html` để thử website mẫu.

**API và admin:** [worker.mjs](worker.mjs) có Worker JavaScript và schema D1 mẫu. Mở [hướng dẫn Worker](03-worker-d1-admin.md) để triển khai thử. Admin ở `/admin`, đọc nội dung công khai qua `/api/message`; ghi chỉ bằng secret. Đặt secret của chính bạn trong Cloudflare, không có mật khẩu mặc định.

Chạy kiểm thử logic với `node --test worker.test.mjs` (Node.js 24 hoặc phiên bản hỗ trợ fetch, Web Crypto và SQLite tích hợp). Không cần token hoặc tài khoản để chạy test. Đây là các test cục bộ với SQLite, không thay cho nghiệm thu triển khai Cloudflare thật.

## Phạm vi miễn phí

- GitHub Pages phù hợp website tài liệu, cá nhân và cộng đồng công khai; không dùng làm hosting miễn phí cho cửa hàng, thanh toán hoặc SaaS thương mại trái điều khoản. [Giới hạn Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- Workers Free có hạn mức theo tài khoản, hiện là 100.000 yêu cầu/ngày. [Giới hạn Workers](https://developers.cloudflare.com/workers/platform/limits/).
- D1 Free có hạn mức đọc/ghi và lưu trữ; vượt hạn mức có thể làm truy vấn lỗi đến kỳ làm mới. [Giá D1](https://developers.cloudflare.com/d1/platform/pricing/).
- Tên miền tự mua có thể mất phí. Nếu chưa có tên miền, dùng địa chỉ `.github.io`, `.pages.dev` hoặc `.workers.dev`. Không tự bật gói trả phí.

Các giới hạn và giao diện dịch vụ có thể thay đổi. Luôn kiểm tra tài liệu chính thức trước khi triển khai. Không công bố dữ liệu cá nhân, thông tin tài khoản, token hoặc dữ liệu game riêng tư.

## Góp ý

Mở Issue nếu phát hiện bước không còn đúng hoặc muốn bổ sung chủ đề. Không đăng mật khẩu, API key, ảnh màn hình chứa thông tin đăng nhập trong Issue.

