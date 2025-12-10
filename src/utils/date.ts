export const formatDate = (date?: string | Date): string =>
  date ? new Date(date).toISOString().split("T")[0] : "";

export const getDateToday = () => new Date().toISOString().slice(0, 10);
