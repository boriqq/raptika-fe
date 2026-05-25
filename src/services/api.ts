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
export const login = async (email: string, password: string) => {
  const res = await api.post("/login", { email, password });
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

export const exportIntopReport = async (year: number, month?: number) => {
  const res = await api.get("/intop/export", {
    params: { year, month },
    responseType: "blob",
  });
  return res.data;
};

export const exportRekayasaReport = async (year: number, month?: number) => {
  const res = await api.get("/rekayasa/export", {
    params: { year, month },
    responseType: "blob",
  });
  return res.data;
};

// ─── REKAYASA APLIKASI ──────────────────────────────────
export const getAppReplicationsSummary = async (year?: number) => {
  const res = await api.get("/rekayasa/application-replications/summary", { params: { year } });
  return res.data;
};

export const getAppReplications = async (year?: number) => {
  const res = await api.get("/rekayasa/application-replications", { params: { year } });
  return res.data;
};

export const createAppReplication = async (payload: any) => {
  const res = await api.post("/rekayasa/application-replications", payload);
  return res.data;
};

export const updateAppReplication = async (id: number, payload: any) => {
  const res = await api.put(`/rekayasa/application-replications/${id}`, payload);
  return res.data;
};

export const deleteAppReplication = async (id: number) => {
  const res = await api.delete(`/rekayasa/application-replications/${id}`);
  return res.data;
};

export const getMentoringPerformances = async (year?: number) => {
  const res = await api.get("/rekayasa/mentoring-performances", { params: { year } });
  return res.data;
};

export const createMentoringPerformance = async (payload: any) => {
  const res = await api.post("/rekayasa/mentoring-performances", payload);
  return res.data;
};

export const updateMentoringPerformance = async (id: number, payload: any) => {
  const res = await api.put(`/rekayasa/mentoring-performances/${id}`, payload);
  return res.data;
};

export const deleteMentoringPerformance = async (id: number) => {
  const res = await api.delete(`/rekayasa/mentoring-performances/${id}`);
  return res.data;
};

// ==========================================
// 6. Integrasi Interoperabilitas (Intop)
// ==========================================

export const getIntopMandateServiceSummaries = async (year: number) => {
  const res = await api.get(`/intop/intop-mandate-service-summaries?year=${year}`);
  return res.data;
};
export const createIntopMandateServiceSummary = async (data: any) => {
  const res = await api.post("/intop/intop-mandate-service-summaries", data);
  return res.data;
};
export const updateIntopMandateServiceSummary = async (id: number, data: any) => {
  const res = await api.put(`/intop/intop-mandate-service-summaries/${id}`, data);
  return res.data;
};
export const deleteIntopMandateServiceSummary = async (id: number) => {
  const res = await api.delete(`/intop/intop-mandate-service-summaries/${id}`);
  return res.data;
};

export const getServiceCatalogs = async (year: number) => {
  const res = await api.get(`/intop/service-catalogs?year=${year}`);
  return res.data;
};
export const createServiceCatalog = async (data: any) => {
  const res = await api.post("/intop/service-catalogs", data);
  return res.data;
};
export const updateServiceCatalog = async (id: number, data: any) => {
  const res = await api.put(`/intop/service-catalogs/${id}`, data);
  return res.data;
};
export const deleteServiceCatalog = async (id: number) => {
  const res = await api.delete(`/intop/service-catalogs/${id}`);
  return res.data;
};

export const getIntegrationSummaries = async (year: number) => {
  const res = await api.get(`/intop/integration-summaries?year=${year}`);
  return res.data;
};
export const createIntegrationSummary = async (data: any) => {
  const res = await api.post("/intop/integration-summaries", data);
  return res.data;
};
export const updateIntegrationSummary = async (id: number, data: any) => {
  const res = await api.put(`/intop/integration-summaries/${id}`, data);
  return res.data;
};
export const deleteIntegrationSummary = async (id: number) => {
  const res = await api.delete(`/intop/integration-summaries/${id}`);
  return res.data;
};