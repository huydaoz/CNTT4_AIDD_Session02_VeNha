const { filterByStatus } = require('./filters');

/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalizedCurrent = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = ['all', 'active', 'done'].includes(normalizedCurrent)
    ? normalizedCurrent
    : 'all';
  const labels = {
    all: 'Tất cả',
    active: 'Đang làm',
    done: 'Đã xong',
  };
  const tabs = ['all', 'active', 'done'].map(status => {
    const label = `${labels[status]} (${filterByStatus(tasks, status).length})`;
    return status === selected ? `[${label}]` : label;
  });

  return tabs.join(' · ');
}
module.exports = { renderTabs };
