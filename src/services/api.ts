import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  headers: { "Content-Type": "application/json" },
});

// API contracts are based on Section 16 of the requirements.
// Confirm all proposed endpoints and response schemas with the backend developer.
api.interceptors.response.use(
  response => response,
  error => {
    const status = error?.response?.status;
    if (status === 401) window.location.href = "/login";
    return Promise.reject(error);
  }
);

export const endpoints = {
  login: "/api/auth/login", me: "/api/auth/me", logout: "/api/auth/logout",
  influencers: "/api/influencers", referrals: "/api/referrals",
  vendorIncome: "/api/vendor-income", commissionRules: "/api/commission-rules",
  commissions: "/api/commissions", payouts: "/api/payouts",
  reportSummary: "/api/reports/summary",
  influencerPerformance: "/api/reports/influencer-performance",
};