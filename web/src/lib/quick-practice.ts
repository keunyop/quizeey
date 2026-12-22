// Direct questions have their own progress and leave the saved set untouched.
export const foodsafeTopics = [
  { label: 'Raw meat storage', href: '/en/foodsafe-level-1?questId=8300240003&verNbr=202611' },
  { label: 'Cooling soup', href: '/en/foodsafe-level-1?questId=8300240007&verNbr=202611' },
  { label: 'Cleaning and sanitizing', href: '/en/foodsafe-level-1?questId=8300240008&verNbr=202611' },
] as const;

export const quickPractice = {
  foodsafe: { label: 'FOODSAFE', href: foodsafeTopics[0].href },
  ccna: { label: 'CCNA', href: '/en/ccna-200-301?questId=8000020403&verNbr=202610' },
  california: { label: 'Real estate', href: '/en/california-real-estate-salesperson?questId=8200236121&verNbr=202610' },
} as const;
