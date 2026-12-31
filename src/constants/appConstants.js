export const GOAL_CATEGORIES = [
  { id: "Emergency Fund", label: "Emergency Fund", icon: "🛡️", color: "amber" },
  { id: "Vacation", label: "Vacation Goal", icon: "✈️", color: "sky" },
  { id: "Car", label: "Car Goal", icon: "🚗", color: "purple" },
  { id: "House", label: "House Goal", icon: "🏠", color: "emerald" },
  { id: "Savings", label: "Savings Goals", icon: "💰", color: "indigo" },
  { id: "Education", label: "Education", icon: "🎓", color: "blue" },
  { id: "Retirement", label: "Retirement", icon: "🏖️", color: "teal" },
  { id: "Other", label: "Other Goal", icon: "🎯", color: "slate" },
];

export const initialState = {
  user: null,
  transactions: [],
  budgets: [],
  goals: [],
  categories: [
    "Food",
    "Transport",
    "Shopping",
    "Entertainment",
    "Bills",
    "Healthcare",
    "Salary",
    "Other",
  ],
  theme: "light",
  currency: "INR",
  loading: false,
  error: null,
};
