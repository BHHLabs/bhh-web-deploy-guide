# 02 · Tên miền và HTTPS

Mẫu dùng `example.com` (tên minh họa). Không thay đổi DNS sản xuất khi chưa biết bản ghi nào đang chạy mail hoặc dịch vụ khác.

## Tên miền phụ cho Pages

1. Xác minh quyền tên miền trong GitHub theo hướng dẫn chính thức để giảm nguy cơ domain takeover.
2. Trong repo đã triển khai Pages, **Settings → Pages → Custom domain** nhập `docs.example.com`.
3. Trên Cloudflare DNS của tên miền, thêm CNAME:

| Type | Name | Target | Proxy |
|---|---|---|---|
| CNAME | docs | OWNER.github.io | DNS only |

Không thêm đường dẫn `/REPO/` vào target. Với tên miền gốc, tham khảo cấu hình apex A/AAAA hoặc ALIAS/ANAME của GitHub và Cloudflare; kiểm tra bản ghi xung đột trước khi sửa. Không dùng DNS wildcard.

4. Đợi DNS được GitHub kiểm tra và chứng chỉ được cấp. Bật **Enforce HTTPS** khi có thể.
5. Mở `https://docs.example.com/`. Kiểm tra các ảnh, CSS, JS đều tải HTTPS.

## Tên miền Worker

Worker có địa chỉ `https://TEN-WORKER.TEN-TAI-KHOAN.workers.dev`. Khi có domain riêng, vào Worker → Domains và thêm Custom Domain nếu cần. Không dùng chung hostname đang gắn Pages. Ví dụ Pages ở `docs.example.com`, Worker ở `api.example.com`.

## Xử lý lỗi

- DNS chưa trỏ đúng: kiểm tra CNAME, A/AAAA xung đột và đúng tên repo.
- HTTPS chưa được: chờ cấp phát, để DNS only trong giai đoạn xác minh Pages, tránh chỉnh nhiều cấu hình cùng lúc.
- Không xóa MX, TXT, SPF/DKIM hoặc DNS dịch vụ khác chỉ để gắn website.
- Không dùng SSL Flexible để che lỗi kết nối origin.

Nguồn: [GitHub Pages custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
