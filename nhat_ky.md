# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `8a5fbf3` | Agent task (AI-2) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thay thân `filterByStatus` trong `src/filters.js`; ba test A qua, bảy lỗi còn lại thuộc B/C/D. `node -e` kiểm tra status thiếu/null/số/không hợp lệ, `' Done '`, `'ACTIVE'`, `done` chỉ nhận `true`, mảng mới và danh sách gốc không đổi; tất cả qua. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Trong thư mục `C:\Users\zed99\Downloads\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`, thực hiện duy nhất Phần A theo yêu cầu dưới đây. Chỉ sửa `src/filters.js`; không sửa/tạo/xóa tệp khác; không commit; không cài package. Sau đó kiểm tra `git diff -- src/filters.js` và chạy `npm test`, rồi báo chính xác nội dung diff tóm tắt và số tests/pass/fail.

YÊU CẦU PHẦN A:
Hàm `filterByStatus(tasks, status)` trả các việc theo status: `'all'` là mọi việc, `'active'` là việc chưa xong, `'done'` là việc đã xong. Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (false, không có trường done, chuỗi `'false'`, số 1) là chưa xong. `status` bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (`' Done '` như `'done'`). Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc, không báo lỗi. Luôn trả một mảng mới, giữ thứ tự danh sách. Không được thay đổi danh sách hay việc truyền vào.
