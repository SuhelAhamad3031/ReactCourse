export const formatDate = (date) => {
  if (!date) return '';

  return date.split('-').reverse().join('-');
};