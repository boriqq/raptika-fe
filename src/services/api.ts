import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// ✅ Auto-attach token ke setiap request
api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Auto-redirect ke login kalau token expired (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ─── AUTH ────────────────────────────────────────────────
export const login = async (username: string, password: string) => {
  const res = await api.post("/login", { username, password });
  return res.data; // expects { token, user }
};

export const logout = async () => {
  await api.post("/logout");
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// ─── REPORTS ─────────────────────────────────────────────
export const getReports = async (team: string, year?: number) => {
  const res = await api.get("/reports", {
    params: { team, year },
  });
  return res.data;
};

export const getReportByMonth = async (
  team: string,
  year: number,
  month: number
) => {
  const res = await api.get("/reports", {
    params: { team, year, month },
  });
  return res.data;
};

export const createReport = async (payload: any) => {
  const res = await api.post("/reports", payload);
  return res.data;
};

export const updateReport = async (id: number, payload: any) => {
  const res = await api.put(`/reports/${id}`, payload);
  return res.data;
};

export const deleteReport = async (id: number) => {
  const res = await api.delete(`/reports/${id}`);
  return res.data;
};

// ─── EXPORT ──────────────────────────────────────────────
export const exportReport = async (team: string, year: number) => {
  const res = await api.get("/export", {
    params: { team, year },
    responseType: "blob",
  });
  return res.data;
};