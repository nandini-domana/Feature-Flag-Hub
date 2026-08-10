import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getPercentageRollout = async (flagId: number) => {
  const response = await axios.get(
    `${API_URL}/percentage-rollout/${flagId}`
  );

  return response.data;
};

export const savePercentageRollout = async (data: {
  flag_id: number;
  percentage: number;
}) => {
  const response = await axios.post(
    `${API_URL}/percentage-rollout/`,
    data
  );

  return response.data;
};