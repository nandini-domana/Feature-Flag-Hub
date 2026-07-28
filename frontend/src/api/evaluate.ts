import api from "./axios";

export const evaluateFlag = async (
  flagId: number,
  userId: number,
  environment: string
) => {

  const res = await api.post(
    `/evaluate/${flagId}`,
    null,
    {
      params: {
        user_id: userId,
        environment: environment,
      },
    }
  );

  return res.data;
};