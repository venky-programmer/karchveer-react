import { createContext, useReducer, useEffect, useCallback } from "react";
import { initialState } from "../constants/appConstants";
import { appReducer } from "../reducers/appReducer";
import { ACTIONS } from "../constants/actionTypes";
import { useAuth } from "./AuthContext";
import {
  transactionsAPI,
  budgetsAPI,
  goalsAPI,
  seedAPI,
} from "../services/api";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { isAuthenticated, user } = useAuth();

  // Sync user preferred currency if available
  useEffect(() => {
    if (user?.currency && user.currency !== state.currency) {
      dispatch({ type: ACTIONS.SET_CURRENCY, payload: user.currency });
    }
  }, [user, state.currency]);

  // Load all user data from MongoDB backend REST API when authenticated
  const fetchAppData = useCallback(async () => {
    if (!isAuthenticated) {
      dispatch({ type: ACTIONS.CLEAR_ALL_DATA });
      return;
    }

    try {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });

      const [txRes, bgRes, glRes] = await Promise.all([
        transactionsAPI.getAll(),
        budgetsAPI.getAll(),
        goalsAPI.getAll(),
      ]);

      if (txRes.data.success) {
        dispatch({
          type: ACTIONS.SET_TRANSACTIONS,
          payload: txRes.data.data,
        });
      }

      if (bgRes.data.success) {
        dispatch({
          type: ACTIONS.SET_BUDGETS,
          payload: bgRes.data.data,
        });
      }

      if (glRes.data.success) {
        dispatch({
          type: ACTIONS.SET_GOALS,
          payload: glRes.data.data,
        });
      }
    } catch (err) {
      console.error("Failed to load user financial data from API:", err);
    } finally {
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchAppData();
  }, [fetchAppData]);

  // Async API action helpers that also update reducer state
  const addTransaction = async (formDataOrData) => {
    const res = await transactionsAPI.create(formDataOrData);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.ADD_TRANSACTION,
        payload: res.data.data,
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to create transaction");
  };

  const updateTransaction = async (id, formDataOrData) => {
    const res = await transactionsAPI.update(id, formDataOrData);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.UPDATE_TRANSACTION,
        payload: res.data.data,
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to update transaction");
  };

  const deleteTransaction = async (id) => {
    const res = await transactionsAPI.delete(id);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.DELETE_TRANSACTION,
        payload: id,
      });
      return res.data;
    }
    throw new Error(res.data.message || "Failed to delete transaction");
  };

  const addBudget = async (budgetData) => {
    const res = await budgetsAPI.create(budgetData);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.ADD_BUDGET,
        payload: res.data.data,
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to create budget");
  };

  const updateBudget = async (id, budgetData) => {
    const res = await budgetsAPI.update(id, budgetData);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.UPDATE_BUDGET,
        payload: res.data.data,
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to update budget");
  };

  const deleteBudget = async (id) => {
    const res = await budgetsAPI.delete(id);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.DELETE_BUDGET,
        payload: id,
      });
      return res.data;
    }
    throw new Error(res.data.message || "Failed to delete budget");
  };

  const addGoal = async (goalData) => {
    const res = await goalsAPI.create(goalData);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.ADD_GOAL,
        payload: res.data.data,
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to create goal");
  };

  const updateGoal = async (id, goalData) => {
    const res = await goalsAPI.update(id, goalData);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.UPDATE_GOAL,
        payload: res.data.data,
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to update goal");
  };

  const deleteGoal = async (id) => {
    const res = await goalsAPI.delete(id);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.DELETE_GOAL,
        payload: id,
      });
      return res.data;
    }
    throw new Error(res.data.message || "Failed to delete goal");
  };

  const addGoalContribution = async (id, contribution) => {
    const res = await goalsAPI.addContribution(id, contribution);
    if (res.data.success) {
      dispatch({
        type: ACTIONS.ADD_GOAL_CONTRIBUTION,
        payload: {
          goalId: id,
          amount: contribution.amount,
          note: contribution.note,
          date: contribution.date,
        },
      });
      return res.data.data;
    }
    throw new Error(res.data.message || "Failed to add contribution");
  };

  const seedDummyData = async (reset = true) => {
    const res = await seedAPI.seedDummyData(reset);
    if (res.data.success) {
      await fetchAppData();
      return res.data;
    }
    throw new Error(res.data.message || "Failed to seed dummy data");
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        fetchAppData,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addBudget,
        updateBudget,
        deleteBudget,
        addGoal,
        updateGoal,
        deleteGoal,
        addGoalContribution,
        seedDummyData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
