import api from "./axios";

export const getSystemStatus = async () => {
  const res = await api.get("/system-status");
  return res.data;
};