# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `8a5fbf3` | Agent task (AI-2) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thay thân `filterByStatus` trong `src/filters.js`; ba test A qua, bảy lỗi còn lại thuộc B/C/D. `node -e` kiểm tra status thiếu/null/số/không hợp lệ, `' Done '`, `'ACTIVE'`, `done` chỉ nhận `true`, mảng mới và danh sách gốc không đổi; tất cả qua. |
| 2 | B | `4f0d1a1` | Agent task (AI-2) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thay thân hàm trong `src/report.js`; cả hai test B qua, năm lỗi còn lại thuộc C/D. Ca `node -e` kiểm tra hạn hôm nay, dữ liệu `done`/assignee/due bất thường, lỗi `now` và danh sách gốc; qua. Cùng thời điểm được kiểm tra với `TZ=America/Los_Angeles` và `TZ=Asia/Tokyo`, kết quả theo đúng ngày địa phương. |
| 3 | C | `c51efe1` | Agent task (AI-2) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thay thân `renameTask`; ba test C qua, hai lỗi còn lại thuộc D. `node -e` xác nhận trim đúng, độ dài 60 được nhận/61 bị từ chối, kiểu dữ liệu không hợp lệ và mã vắng báo đúng lỗi, danh sách và việc đầu vào giữ nguyên. |
| - | D | `d44144e` | Không dùng agent | `src/tabs.js` (tự viết) | tests 14, pass 14, fail 0 | Giữ | Dòng thẻ dùng `filterByStatus` để đếm; test suite và ca `ACTIVE`/status không hợp lệ, dữ liệu `done` không phải boolean đều cho kết quả đúng. |

## Yêu cầu đã gửi

### Lượt 1

Trong thư mục `C:\Users\zed99\Downloads\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`, thực hiện duy nhất Phần A theo yêu cầu dưới đây. Chỉ sửa `src/filters.js`; không sửa/tạo/xóa tệp khác; không commit; không cài package. Sau đó kiểm tra `git diff -- src/filters.js` và chạy `npm test`, rồi báo chính xác nội dung diff tóm tắt và số tests/pass/fail.

YÊU CẦU PHẦN A:
Hàm `filterByStatus(tasks, status)` trả các việc theo status: `'all'` là mọi việc, `'active'` là việc chưa xong, `'done'` là việc đã xong. Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (false, không có trường done, chuỗi `'false'`, số 1) là chưa xong. `status` bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (`' Done '` như `'done'`). Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc, không báo lỗi. Luôn trả một mảng mới, giữ thứ tự danh sách. Không được thay đổi danh sách hay việc truyền vào.

### Lượt 2

Trong thư mục `C:\Users\zed99\Downloads\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`, thực hiện duy nhất Phần B theo yêu cầu dưới đây. Chỉ sửa `src/report.js`; không sửa/tạo/xóa tệp khác; không commit; không cài package. Sau đó kiểm tra `git diff -- src/report.js` và chạy `npm test`, rồi báo chính xác nội dung diff tóm tắt và số tests/pass/fail.

YÊU CẦU PHẦN B:
Hàm `countOverdueByAssignee(tasks, now)` trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm `now`. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả `{}`. Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, không có trường `done`, chuỗi `'false'`, số `1`) là chưa xong. Việc quá hạn là việc chưa xong và có hạn (`due`, dạng `YYYY-MM-DD`) trước ngày của `now` theo giờ máy. Việc có hạn đúng ngày hôm nay chưa quá hạn. Hạn trống (`null`, chuỗi rỗng, không có trường `due`) không tính. Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (`null`, chuỗi rỗng, không có trường `assignee`) thì ghi là `'Chưa giao'`. Dùng đúng thời điểm `now` được truyền vào, cho kết quả đúng ở mọi múi giờ của máy. `now` không phải một ngày giờ hợp lệ thì ném lỗi `Error` với thông báo `Thời điểm không hợp lệ`. Không được thay đổi danh sách hay việc truyền vào.

### Lượt 3

Trong thư mục `C:\Users\zed99\Downloads\S02_ve_nha\Bai thuc hanh ve nha\starter\todo-sprint`, thực hiện duy nhất Phần C theo yêu cầu dưới đây. Chỉ sửa `src/tasks.js`; không sửa/tạo/xóa tệp khác; không commit; không cài package. Sau đó kiểm tra `git diff -- src/tasks.js` và chạy `npm test`, rồi báo chính xác nội dung diff tóm tắt và số tests/pass/fail.

YÊU CẦU PHẦN C:
Hàm `renameTask(list, id, newTitle)` trả danh sách mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên. Ném lỗi `Error` với đúng thông báo, danh sách gốc vẫn không đổi:
- `newTitle` không phải chuỗi, hoặc rỗng sau khi bỏ khoảng trắng hai đầu: `Tiêu đề phải là chuỗi khác rỗng`
- Dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu: `Tiêu đề tối đa 60 ký tự`
- Không có việc mã `id`: `Không có việc T9` (chữ `Không có việc`, một khoảng trắng, rồi mã)
Không được thay đổi danh sách hay bất kỳ việc nào trong đầu vào.
