export const getMonthFromDate = (dateString) => {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getDayName = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { weekday: 'short' });
};

export const getMonthName = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};

export const getCurrentMonthDateRange = () => {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return {
    start: startDate.toISOString().split('T')[0],
    end: endDate.toISOString().split('T')[0],
  };
};

export const isDateInRange = (dateString, startDate, endDate) => {
  const date = new Date(dateString);
  const start = new Date(startDate);
  const end = new Date(endDate);
  return date >= start && date <= end;
};
