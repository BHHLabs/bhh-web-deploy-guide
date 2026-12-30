# 06 · Tạo website không cần GitHub

Tải trực tiếp bằng Cloudflare Pages Direct Upload. [Mở bài tương tác](https://bhhlabs.github.io/bhh-web-deploy-guide/#bai-6).

## 1. Chuẩn bị website trên máy

Tạo thư mục <code>my-web</code>, mở Notepad hoặc VS Code, lưu mẫu dưới đây dưới dạng UTF-8 với tên <code>index.html</code> (Notepad: chọn All files khi lưu, tránh đuôi .txt). Mở bằng trình duyệt, bấm nút; phải thấy “Website chạy tốt!”. Với dự án nhiều tệp, tải <a href="./demo.html" download>demo.html</a> (đổi tên thành index.html), <a href="./style.css" download>style.css</a>, <a href="./app.js" download>app.js</a>, <a href="./message.json" download>message.json</a> và giữ đường dẫn tương đối. Với fetch/JSON có thể chạy local bằng <code>python -m http.server 8000</code>, mở <code>http://localhost:8000/</code>, Ctrl+C để dừng. Mẫu một tệp không cần Python.

```html
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Website đầu tiên</title>
<style>
body {font:1rem system-ui; margin:24px; color:#153c35;}
button {font:inherit; padding:12px;}
</style>
</head>
<body>
<h1>Xin chào!</h1>
<button id="hello">Bấm thử</button>
<p id="msg" aria-live="polite"></p>
<script>
document.querySelector('#hello').onclick = () => {
  document.querySelector('#msg').textContent = 'Website chạy tốt!';
};
</script>
</body>
</html>
```


## 2. Tải thẳng lên Cloudflare

<ol><li>Mở <a href="https://dash.cloudflare.com/">Cloudflare Dashboard</a> và đăng nhập, chọn account đúng. Không cần repo hoặc token GitHub.</li><li>Vào <strong>Workers &amp; Pages → Create application</strong>. Chọn liên kết chuyển tới <strong>Pages</strong> (Get started / Continue to Pages), tiếp theo chọn <strong>Drag and drop your files</strong>; không chọn kết nối Git. Nhãn có thể khác theo phiên bản giao diện.</li><li>Đặt tên project, ví dụ <code>my-web-demo</code>. Kéo thả thư mục hoặc ZIP hoàn chỉnh. <code>index.html</code> phải ở cấp gốc, không nằm trong thư mục lồng thêm. Nếu dùng framework, build trước và tải kết quả như <code>dist/</code>; không tải mã nguồn, thư mục node_modules hay tệp .env.</li><li>Chọn <strong>Deploy site / Save and Deploy</strong>, chờ thành công, mở URL thật Cloudflare cấp (thường <code>https://my-web-demo.pages.dev/</code>, có thể kèm hậu tố khi trùng tên).</li><li>Thử nút bấm, ảnh, CSS/JS và HTTPS trên điện thoại và máy tính. Không công bố token, secret hay dữ liệu riêng.</li></ol>


## 3. Cập nhật website, giữ nguyên link

Giữ bản sao mã nguồn local. Sửa và kiểm tra, đóng gói lại toàn bộ bản phát hành. Vào đúng project cũ → <strong>Create a new deployment</strong> → Preview để thử hoặc Production để xuất bản chính thức → upload lại. Xác nhận URL chính đổi nội dung. Nếu gặp lỗi, dùng <a href="https://developers.cloudflare.com/pages/configuration/rollbacks/">Rollback</a> về bản production còn lưu và giữ ZIP dự phòng. Dự án Direct Upload không thể đổi trực tiếp sang Git integration về sau; nếu muốn Git thì tạo dự án mới.


## 4. Tên miền riêng và HTTPS

<ol><li>Chưa mua domain? Dùng URL <code>.pages.dev</code> được cấp.</li><li>Trong project Pages, chọn <strong>Custom domains → Set up a custom domain</strong>, nhập domain sở hữu như <code>web.example.com</code>.</li><li>DNS trên Cloudflare: xác nhận CNAME do Dashboard tạo. DNS ở nhà cung cấp khác: tạo CNAME hostname phụ trỏ đúng <code>&lt;tên-project&gt;.pages.dev</code>, không có đường dẫn hay https://.</li><li>Với tên miền gốc như example.com, thêm zone vào cùng account Cloudflare và cấu hình nameserver Cloudflare. Không sửa MX/TXT hoặc domain đang chạy khi chưa có kế hoạch.</li><li>Gắn domain trong Pages trước khi tạo CNAME thủ công, tránh 522. Chờ xác minh và chứng chỉ rồi kiểm URL HTTPS. Không tự bật SSL Flexible.</li></ol>


## 5. Lỗi thường gặp, hạn mức miễn phí

<div class="table-scroll"><table><thead><tr><th>Lỗi</th><th>Kiểm tra</th></tr></thead><tbody><tr><td>404 trang chủ</td><td>index.html ở gốc bộ upload</td></tr><tr><td>Ảnh/CSS/JS mất</td><td>Đủ tệp, tên chữ hoa/thường, đường dẫn tương đối</td></tr><tr><td>Trang cũ hiện</td><td>Production hay Preview, tải lại không cache</td></tr><tr><td>522 hoặc HTTPS lỗi</td><td>Custom domains, DNS, chứng chỉ</td></tr></tbody></table></div><p>Theo tài liệu ngày 31/12/2026: kéo-thả giới hạn 1.000 tệp, mỗi tệp tối đa 25 MiB. Pages Free giới hạn 20.000 tệp nếu dùng Wrangler (thư mục không phải ZIP). Kiểm tra <a href="https://developers.cloudflare.com/pages/platform/limits/">hạn mức chính thức</a>; không tự bật gói trả phí. Tên miền tự mua có thể tốn phí.</p>


## 6. Có admin, API, database thì sao?

Website tĩnh không tự có tài khoản, SQL hay ghi dữ liệu dùng chung. Tạo Worker + D1 trực tiếp trong Dashboard theo <a href="#bai-3">bài 03</a>, không cần GitHub nếu dùng D1; bỏ qua phần GitHub PAT của bài 04. Secret phải đặt ở backend. Pages không chạy PHP/MySQL như VPS; kéo-thả không biên dịch Pages Functions trong thư mục functions.


## 7. Public hay Private?

<p><strong>GitHub Free:</strong> Pages cần repo public. Các gói Pro/Team/Enterprise hỗ trợ nguồn repo private nhưng site đã phát hành public theo mặc định; quyền truy cập site là thiết lập riêng. Đổi public thành private trên Free sẽ tự ngừng Pages; lên kế hoạch gỡ hoặc cập nhật DNS custom domain trước khi đổi để tránh domain takeover.</p><p><strong>Direct Upload:</strong> giữ mã nguồn trên máy/kho riêng, nhưng HTML/CSS/JS đã phát hành công khai mặc định, có thể được đọc qua trình duyệt. Không nhúng secret, token hoặc backend nhạy cảm.</p><p>Muốn chỉ nhóm người vào được, cấu hình Cloudflare Access, bảo vệ mọi URL production .pages.dev, custom domain và preview; thử bằng cửa sổ chưa đăng nhập. Bật Access cho preview không tự bảo vệ production. Workers Static Assets có Access cấp Worker có thể bảo vệ mọi domain/preview. Xem <a href="https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility">GitHub visibility</a>, <a href="https://developers.cloudflare.com/pages/configuration/preview-deployments/">Preview Access</a>, <a href="https://developers.cloudflare.com/pages/platform/known-issues/">Pages production Access</a>, <a href="https://developers.cloudflare.com/workers/configuration/cloudflare-access/">Workers Access</a>.</p>


## Phương án CLI mới: Workers Static Assets

Tài liệu Cloudflare tháng 11/2026 khuyến nghị Workers Static Assets cho website mới. Pages Direct Upload vẫn dùng được và dễ thao tác kéo-thả. Nếu dùng Node.js, tạo dự án từ máy bằng <code>npm create cloudflare@latest -- my-static-site</code>, chọn mẫu website tĩnh, không kết nối repo; đặt HTML vào thư mục asset được cấu hình rồi chạy <code>npx wrangler deploy</code> từ thư mục dự án. Kiểm tra URL .workers.dev và cấu hình <a href="https://developers.cloudflare.com/workers/configuration/routing/custom-domains/">custom domain Worker</a> nếu cần.

Nguồn: [Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/get-started/).

