export function exportDayWiseSchoolVisitReport(rows = []) {
  if (!rows.length) {
    alert('Export করার মতো কোনো ডেটা নেই।');
    return;
  }
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map(row =>
      headers.map(h => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')
    )
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'keakids-day-wise-report.csv';
  a.click();
  URL.revokeObjectURL(url);
}
