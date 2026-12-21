# Xuất bản bài trên Thái An

Trang chủ, danh sách chuyên mục và sitemap được GitHub Pages tạo từ các bài khi xuất bản. Không chèn thẻ bài thủ công vào index.html, home.html hoặc các trang chuyên mục. Xem thử bằng Jekyll, không mở trực tiếp tệp nguồn HTML.

1. Chỉ đưa bản đã được duyệt lên main. Mỗi bản ngôn ngữ là một tệp HTML ở thư mục gốc, theo mẫu một bài cùng chuyên mục. Giữ tên tệp khi sửa bài đã chia sẻ.
2. Ở đầu tệp, trước doctype, điền khối YAML như dưới đây. Dùng ngày giờ xuất bản lần đầu theo giờ Việt Nam, thêm hai chữ số cuối để phân thứ tự nếu trùng giây. Số lớn hơn đứng trên. Không đổi mốc khi chỉnh sửa. Đây là khóa sắp xếp, không hẹn giờ đăng. Không đưa bản nháp hoặc bài chờ lịch vào main.
3. Dùng guide_vi hoặc guide_en cho Cẩm nang, kèm ta_topic. Dùng story_vi hoặc story_en cho Tạp chí, thay dòng ta_topic bằng ta_image trỏ đến ảnh có thật trong assets. Đặt tiêu đề và mô tả bằng văn bản thuần, dùng chuỗi JSON khi có dấu nháy. Đồng bộ canonical, hreflang, tiêu đề và liên kết trở về chuyên mục trong bài.
4. Sau khi Pages xuất bản, kiểm tra bài trong đúng chuyên mục, trang chủ cùng ngôn ngữ (4 Cẩm nang và 2 Tạp chí gần nhất), ảnh và sitemap.xml. Khi có bản dịch, kiểm tra cả hai chiều đổi ngôn ngữ.

```yaml
---
layout: none
ta_group: "guide_vi"
ta_order: "YYYY-MM-DD HH:MM:SS-01"
ta_heading: "Tên bài"
ta_summary: "Lời giới thiệu"
ta_topic: "Chủ đề"
---
```
