import api from "./axios";

export const getMetrics = async (
  flagKey: string,
  days: number = 7
) => {
  const res = await api.get(
    `/metrics/${flagKey}?days=${days}`
  );

  return res.data;
};