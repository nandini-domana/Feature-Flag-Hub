import api from "./axios";

export const getAuditLogs = async () => {
  const res = await api.get("/audit/");
  return res.data;
};

export const deleteAuditLog = async (id: number) => {
  const res = await api.delete(`/audit/${id}`);
  return res.data;
};