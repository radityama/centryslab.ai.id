export function isHolidaySeason(date: Date): boolean {
  if (Number.isNaN(date.getTime())) return false;
  const month = date.getMonth();
  const day = date.getDate();
  return (month === 11 && day >= 20) || (month === 0 && day === 1);
}
