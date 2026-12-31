import "../config/env.js";

import mongoose from "mongoose";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

const testAPI = async () => {
  try {
    console.log("🧪 Testing FinTrack Pro Backend REST APIs...\n");

    // 1. Health check
    const healthRes = await axios.get(`${BASE_URL}/health`);
    console.log("✅ 1. GET /api/health:", healthRes.data.status);

    // 2. Login with Demo User
    const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
      email: "demo@fintrackpro.com",
      password: "password123",
      rememberMe: true,
    });
    console.log("✅ 2. POST /api/auth/login:", loginRes.data.message);
    const token = loginRes.data.token;
    const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

    // 3. Get current user profile (Me)
    const meRes = await axios.get(`${BASE_URL}/auth/me`, authHeaders);
    console.log("✅ 3. GET /api/auth/me:", meRes.data.data.name, meRes.data.data.email);

    // 4. Update Profile
    const updateRes = await axios.put(
      `${BASE_URL}/auth/profile`,
      { bio: "Passionate personal finance manager & investor." },
      authHeaders
    );
    console.log("✅ 4. PUT /api/auth/profile:", updateRes.data.message);

    // 5. Get Transactions
    const txRes = await axios.get(`${BASE_URL}/transactions`, authHeaders);
    const expenses = txRes.data.data.filter((t) => t.type === "expense");
    console.log(
      `✅ 5. GET /api/transactions: Total ${txRes.data.count} (including ${expenses.length} dummy expenses)`
    );

    // 6. Create Transaction
    const createTxRes = await axios.post(
      `${BASE_URL}/transactions`,
      {
        title: "Test Coffee Expense",
        amount: 250,
        category: "Food",
        type: "expense",
        date: "2026-11-11",
        notes: "Automated test coffee",
      },
      authHeaders
    );
    console.log("✅ 6. POST /api/transactions:", createTxRes.data.data.title, createTxRes.data.data.id);
    const createdTxId = createTxRes.data.data.id;

    // 7. Delete Test Transaction
    const delTxRes = await axios.delete(
      `${BASE_URL}/transactions/${createdTxId}`,
      authHeaders
    );
    console.log("✅ 7. DELETE /api/transactions/:id:", delTxRes.data.message);

    // 8. Get Budgets
    const bgRes = await axios.get(`${BASE_URL}/budgets`, authHeaders);
    console.log(`✅ 8. GET /api/budgets: Found ${bgRes.data.count} monthly budgets`);

    // 9. Get Goals
    const glRes = await axios.get(`${BASE_URL}/goals`, authHeaders);
    console.log(`✅ 9. GET /api/goals: Found ${glRes.data.count} goals`);
    const goalId = glRes.data.data[0].id;

    // 10. Add Goal Contribution
    const contRes = await axios.post(
      `${BASE_URL}/goals/${goalId}/contributions`,
      { amount: 5000, note: "Test automated deposit", date: "2026-11-11" },
      authHeaders
    );
    console.log("✅ 10. POST /api/goals/:id/contributions:", contRes.data.message);

    // 11. Forgot Password Test
    const forgotRes = await axios.post(`${BASE_URL}/auth/forgot-password`, {
      email: "demo@fintrackpro.com",
    });
    console.log("✅ 11. POST /api/auth/forgot-password:", forgotRes.data.message);

    console.log("\n🎉 ALL REST API ENDPOINTS TESTED & PASSED PERFECTLY!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Test failed:", err.response?.data || err.message);
    process.exit(1);
  }
};

testAPI();

