import api from "./axios";

export const evaluateFlag = async (
  flagId: number,
  userId: number,
  environment: string
) => {

  const res = await api.post(
    `/evaluate/${flagId}/evaluate`,
    {
      user_id: userId,
      environment: environment,
      country: "India"
    }
  );

  return res.data;
};