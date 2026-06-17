export const CATEGORIES = [
  { label: 'Food',          icon: 'fast-food',       color: '#FF9F43' },
  { label: 'Transport',     icon: 'car',             color: '#3B82F6' },
  { label: 'Salary',        icon: 'briefcase',       color: '#39FF6E' },
  { label: 'Shopping',      icon: 'bag',             color: '#EC4899' },
  { label: 'Bills',         icon: 'receipt',         color: '#F59E0B' },
  { label: 'Entertainment', icon: 'game-controller', color: '#8B5CF6' },
  { label: 'Health',        icon: 'heart',           color: '#EF4444' },
  { label: 'Other',         icon: 'ellipsis-horizontal', color: '#6B7280' },
];

export const getCategoryMeta = (label) =>
  CATEGORIES.find((c) => c.label === label) || CATEGORIES[CATEGORIES.length - 1];
