// Hearth Budget — seed data for the Rivera household, November 2026.
// Every figure on the site comes from here on first load. The household edits
// it in the app afterwards; edits are kept in localStorage, never sent anywhere.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  month: 'November 2026',
  monthKey: '2026-11',
  members: ['Alex Rivera', 'Jordan Rivera', 'Mia (9)', 'Leo (6)'],
};

export const INCOME_SOURCES = [
  { id: 'inc-alex', label: 'Alex — salary, Northside Logistics', amount: 4200 },
  { id: 'inc-jordan', label: 'Jordan — salary, Maple Clinic', amount: 2650 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#7ba05b', budget: 720 },
  { id: 'utilities', label: 'Utilities', color: '#4a90a4', budget: 310 },
  { id: 'transport', label: 'Transport', color: '#b7791f', budget: 420 },
  { id: 'dining', label: 'Dining out', color: '#c05621', budget: 260 },
  { id: 'kids', label: 'Kids & school', color: '#805ad5', budget: 480 },
  { id: 'health', label: 'Health', color: '#c53030', budget: 210 },
  { id: 'fun', label: 'Fun & leisure', color: '#d69e2e', budget: 180 },
  { id: 'subscriptions', label: 'Subscriptions', color: '#718096', budget: 86 },
  { id: 'clothing', label: 'Clothing', color: '#9c6b30', budget: 150 },
  { id: 'home', label: 'Home & garden', color: '#38a169', budget: 120 },
  { id: 'misc', label: 'Everything else', color: '#a0aec0', budget: 150 },
];

export const SAVINGS_PLAN = 800;

// Every November transaction. Category actuals are summed from this list, so
// the planner, the tracker and the dashboard can never disagree.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', merchant: 'Maple Court Apartments', category: 'housing', amount: 1850.0, note: 'Monthly rent' },
  { id: 't02', date: '2026-11-01', merchant: 'Hearth Savings — auto transfer', category: 'savings', amount: 800.0, note: 'Payday auto-save' },
  { id: 't03', date: '2026-11-02', merchant: 'GreenMart', category: 'groceries', amount: 86.4, note: 'Weekly shop' },
  { id: 't04', date: '2026-11-02', merchant: 'StreamFlix', category: 'subscriptions', amount: 15.99, note: 'Monthly plan' },
  { id: 't05', date: '2026-11-03', merchant: 'Riverside Elementary', category: 'kids', amount: 180.0, note: 'School fees, term 2' },
  { id: 't06', date: '2026-11-03', merchant: 'City Metro', category: 'transport', amount: 52.0, note: 'Metro card top-up' },
  { id: 't07', date: '2026-11-04', merchant: 'City Power & Light', category: 'utilities', amount: 128.44, note: 'Electricity bill' },
  { id: 't08', date: '2026-11-05', merchant: 'Noodle House', category: 'dining', amount: 42.5, note: 'Thursday takeaway' },
  { id: 't09', date: '2026-11-05', merchant: 'MusicBox', category: 'subscriptions', amount: 12.99, note: 'Family plan' },
  { id: 't10', date: '2026-11-06', merchant: 'GreenMart', category: 'groceries', amount: 124.75, note: 'Weekly shop' },
  { id: 't11', date: '2026-11-06', merchant: 'Corner Pharmacy', category: 'health', amount: 45.0, note: 'Vitamins & plasters' },
  { id: 't12', date: '2026-11-07', merchant: 'Shell — Oak Avenue', category: 'transport', amount: 48.6, note: 'Petrol' },
  { id: 't13', date: '2026-11-07', merchant: 'Paper & Pine', category: 'misc', amount: 38.4, note: 'Gift wrap & cards' },
  { id: 't14', date: '2026-11-08', merchant: 'City Water Dept', category: 'utilities', amount: 64.8, note: 'Water bill' },
  { id: 't15', date: '2026-11-08', merchant: 'Riverside Cinema', category: 'fun', amount: 58.4, note: 'Family movie night' },
  { id: 't16', date: '2026-11-09', merchant: 'Pizza Night', category: 'dining', amount: 68.2, note: 'Friday pizza' },
  { id: 't17', date: '2026-11-09', merchant: 'CloudDrive', category: 'subscriptions', amount: 9.99, note: 'Photo backup' },
  { id: 't18', date: '2026-11-10', merchant: 'FreshField Market', category: 'groceries', amount: 92.3, note: 'Weekly shop' },
  { id: 't19', date: '2026-11-10', merchant: 'Little Steps Shoes', category: 'kids', amount: 96.4, note: 'Winter shoes for Leo' },
  { id: 't20', date: '2026-11-11', merchant: 'Shell — Oak Avenue', category: 'transport', amount: 96.4, note: 'Petrol' },
  { id: 't21', date: '2026-11-12', merchant: 'NorthNet Internet', category: 'utilities', amount: 105.2, note: 'Broadband' },
  { id: 't22', date: '2026-11-12', merchant: 'Warm & Co', category: 'clothing', amount: 96.2, note: 'Winter jackets' },
  { id: 't23', date: '2026-11-13', merchant: 'Riverside Dental', category: 'health', amount: 62.3, note: 'Mia check-up' },
  { id: 't24', date: '2026-11-14', merchant: 'GreenMart', category: 'groceries', amount: 148.9, note: 'Weekly shop + pantry' },
  { id: 't25', date: '2026-11-15', merchant: 'City Metro', category: 'transport', amount: 88.9, note: 'Metro card top-up' },
  { id: 't26', date: '2026-11-15', merchant: 'NewsPlus', category: 'subscriptions', amount: 47.03, note: 'Annual, split monthly' },
  { id: 't27', date: '2026-11-15', merchant: 'The Game Shelf', category: 'fun', amount: 74.0, note: 'Board games' },
  { id: 't28', date: '2026-11-16', merchant: 'Sushi Bar Kiyo', category: 'dining', amount: 54.35, note: 'Lunch with friends' },
  { id: 't29', date: '2026-11-17', merchant: 'After-School Club', category: 'kids', amount: 145.2, note: 'November sessions' },
  { id: 't30', date: '2026-11-18', merchant: 'Corner Store', category: 'groceries', amount: 76.55, note: 'Top-up shop' },
  { id: 't31', date: '2026-11-19', merchant: 'FixIt Hardware', category: 'home', amount: 74.85, note: 'Tap washer & bulbs' },
  { id: 't32', date: '2026-11-20', merchant: 'QuickLube', category: 'transport', amount: 102.0, note: 'Oil change' },
  { id: 't33', date: '2026-11-21', merchant: 'Corner Pharmacy', category: 'health', amount: 35.0, note: 'Cold medicine' },
  { id: 't34', date: '2026-11-22', merchant: 'FreshField Market', category: 'groceries', amount: 110.2, note: 'Weekly shop' },
  { id: 't35', date: '2026-11-22', merchant: 'Riverside Concert Hall', category: 'fun', amount: 64.0, note: 'Saturday concert' },
  { id: 't36', date: '2026-11-23', merchant: 'Family Diner', category: 'dining', amount: 66.7, note: 'Sunday brunch' },
  { id: 't37', date: '2026-11-24', merchant: 'Riverside Book Fair', category: 'kids', amount: 91.0, note: 'Books for Mia & Leo' },
  { id: 't38', date: '2026-11-25', merchant: 'The Toy Chest', category: 'misc', amount: 50.0, note: 'Birthday gift' },
  { id: 't39', date: '2026-11-26', merchant: 'GreenMart', category: 'groceries', amount: 45.22, note: 'Thanksgiving extras' },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', detail: 'Three months of essentials, for peace of mind', saved: 6800, target: 10000, color: '#2f6b4f' },
  { id: 'g2', name: 'New family car', detail: 'Replace the 2011 sedan before next winter', saved: 3485, target: 8500, color: '#4a90a4' },
  { id: 'g3', name: 'Summer vacation', detail: 'A week by the lake in July', saved: 1968, target: 2400, color: '#b7791f' },
  { id: 'g4', name: 'College fund', detail: 'A start for Mia and Leo', saved: 3050, target: 25000, color: '#805ad5' },
];

// Spending (excluding the savings transfer) for the last six months.
export const MONTHLY_HISTORY = [
  { month: 'Jun', spent: 4380 },
  { month: 'Jul', spent: 4520 },
  { month: 'Aug', spent: 4410 },
  { month: 'Sep', spent: 4690 },
  { month: 'Oct', spent: 4580 },
  { month: 'Nov', spent: 4649 },
];

export const TIPS = [
  { title: 'Groceries are your biggest flexible cost', body: 'At $684 this month you are $36 under budget. A weekly list and one big shop instead of top-ups usually saves a household $40–$60 a month.' },
  { title: 'Kids & school ran $33 over', body: 'School fees and the after-school club land in the same month twice a year. Split the term fee across three months in the planner so November stops surprising you.' },
  { title: 'Your savings rate is 32%', body: 'Income $6,850 against $4,649 of spending and $800 planned saving leaves $1,401 unallocated. Move it to the emergency fund and you hit the $10,000 target in March.' },
];
