/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const today = `${year}-${month}-${day}`;
  const overdueByAssignee = {};

  for (const task of tasks) {
    if (task.done === true || typeof task.due !== 'string') {
      continue;
    }

    const due = task.due;
    const dueMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(due);
    if (!dueMatch || due >= today) {
      continue;
    }

    const dueYear = Number(dueMatch[1]);
    const dueMonth = Number(dueMatch[2]);
    const dueDay = Number(dueMatch[3]);
    const daysInMonth = [
      31,
      (dueYear % 4 === 0 && (dueYear % 100 !== 0 || dueYear % 400 === 0)) ? 29 : 28,
      31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
    ];
    if (dueMonth < 1 || dueMonth > 12 || dueDay < 1 || dueDay > daysInMonth[dueMonth - 1]) {
      continue;
    }

    const rawAssignee = task.assignee;
    const assignee = rawAssignee == null
      ? 'Chưa giao'
      : String(rawAssignee).trim() || 'Chưa giao';
    if (Object.prototype.hasOwnProperty.call(overdueByAssignee, assignee)) {
      overdueByAssignee[assignee] += 1;
    } else {
      Object.defineProperty(overdueByAssignee, assignee, {
        value: 1,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }
  }

  return overdueByAssignee;
}
module.exports = { countOverdueByAssignee };
