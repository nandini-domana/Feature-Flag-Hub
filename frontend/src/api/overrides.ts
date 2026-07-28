import api from "./axios";

export const getOverrides = async (flagId: number) => {
  const res = await api.get(
    `/environment-overrides/${flagId}`
  );

  return res.data;
};

export const createOverride = async (
  flagId: number,
  data: any
) => {
  const res = await api.post(
    `/environment-overrides/${flagId}`,
    null,
    {
      params: {
        environment: data.environment,
        enabled: data.enabled,
      },
    }
  );

  return res.data;
};

export const deleteOverride = async (
  id: number
) => {
  const res = await api.delete(
    `/environment-overrides/${id}`
  );

  return res.data;
};