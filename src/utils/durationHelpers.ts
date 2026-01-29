/**
 * Get days left
 * @param dueDateISO
 */
export const daysLeft = (dueDateISO: string) => {
  const today = new Date();
  const due = new Date(dueDateISO);

  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  const diff = due.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

/**
 * Get status based on days left
 * @param days
 */
export const getStatus = (days: number) => {
  if (days < 0) return 'expired';
  if (days <= 5) return 'danger';
  if (days <= 10) return 'warning';
  return 'success';
};
