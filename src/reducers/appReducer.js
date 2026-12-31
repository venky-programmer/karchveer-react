import { ACTIONS } from "../constants/actionTypes";

export const appReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_TRANSACTIONS:
      return {
        ...state,
        transactions: action.payload.map((t) => ({
          ...t,
          id: t.id || t._id,
        })),
      };

    case ACTIONS.ADD_TRANSACTION:
    case "ADD_TRANSACTION": {
      const newTx = {
        ...action.payload,
        id: action.payload.id || action.payload._id,
      };
      return {
        ...state,
        transactions: [newTx, ...state.transactions],
      };
    }

    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(
          (t) => (t.id || t._id) !== action.payload
        ),
      };

    case ACTIONS.UPDATE_TRANSACTION: {
      const updatedTx = {
        ...action.payload,
        id: action.payload.id || action.payload._id,
      };
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          (t.id || t._id) === updatedTx.id ? updatedTx : t
        ),
      };
    }

    case ACTIONS.SET_BUDGETS:
      return {
        ...state,
        budgets: action.payload.map((b) => ({
          ...b,
          id: b.id || b._id,
        })),
      };

    case ACTIONS.ADD_BUDGET: {
      const newBudget = {
        ...action.payload,
        id: action.payload.id || action.payload._id,
      };
      return {
        ...state,
        budgets: [...state.budgets, newBudget],
      };
    }

    case ACTIONS.UPDATE_BUDGET: {
      const updatedBudget = {
        ...action.payload,
        id: action.payload.id || action.payload._id,
      };
      return {
        ...state,
        budgets: state.budgets.map((budget) =>
          (budget.id || budget._id) === updatedBudget.id ? updatedBudget : budget
        ),
      };
    }

    case ACTIONS.DELETE_BUDGET:
      return {
        ...state,
        budgets: state.budgets.filter(
          (budget) => (budget.id || budget._id) !== action.payload
        ),
      };

    case ACTIONS.SET_GOALS:
      return {
        ...state,
        goals: action.payload.map((g) => ({
          ...g,
          id: g.id || g._id,
        })),
      };

    case ACTIONS.ADD_GOAL: {
      const newGoal = {
        ...action.payload,
        id: action.payload.id || action.payload._id,
      };
      return {
        ...state,
        goals: [newGoal, ...(state.goals || [])],
      };
    }

    case ACTIONS.UPDATE_GOAL: {
      const updatedGoal = {
        ...action.payload,
        id: action.payload.id || action.payload._id,
      };
      return {
        ...state,
        goals: (state.goals || []).map((goal) =>
          (goal.id || goal._id) === updatedGoal.id ? updatedGoal : goal
        ),
      };
    }

    case ACTIONS.DELETE_GOAL:
      return {
        ...state,
        goals: (state.goals || []).filter(
          (goal) => (goal.id || goal._id) !== action.payload
        ),
      };

    case ACTIONS.ADD_GOAL_CONTRIBUTION: {
      const { goalId, amount, note, date } = action.payload;
      const numAmount = Number(amount) || 0;
      return {
        ...state,
        goals: (state.goals || []).map((goal) => {
          if ((goal.id || goal._id) !== goalId) return goal;
          const updatedAmount = Number(goal.currentAmount || 0) + numAmount;
          const newHistoryItem = {
            id: crypto.randomUUID(),
            date: date || new Date().toISOString().split("T")[0],
            amount: numAmount,
            note: note || "Deposit contribution",
          };
          return {
            ...goal,
            currentAmount: updatedAmount,
            history: [newHistoryItem, ...(goal.history || [])],
          };
        }),
      };
    }

    case ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case ACTIONS.SET_CURRENCY:
      return {
        ...state,
        currency: action.payload,
      };

    case ACTIONS.CLEAR_ALL_DATA:
      return {
        ...state,
        transactions: [],
        budgets: [],
        goals: [],
      };

    default:
      return state;
  }
};
