import axios from "axios";
export const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const api = axios.create({ baseURL: `${BASE}/api` });
export const logout = () => { localStorage.removeItem("token"); window.location.reload(); };
api.interceptors.request.use((c) => {
  const t = localStorage.getItem("token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
api.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && localStorage.getItem("token")) logout();
  return Promise.reject(e);
});
export default api;
