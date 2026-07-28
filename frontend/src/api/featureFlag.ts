import api from "./axios";

// Get all feature flags
export const getFeatureFlags = async () => {
  const res = await api.get("/flags/");
  return res.data;
};


// Create feature flag
export const createFeatureFlag = async (data: any) => {
  const res = await api.post("/flags/", data);
  return res.data;
};


// Update feature flag
export const updateFeatureFlag = async (id: number, data: any) => {
  const res = await api.put(`/flags/${id}`, data);
  return res.data;
};


// Toggle enable/disable flag
export const toggleFeatureFlag = async (id: number) => {
  const res = await api.patch(`/flags/${id}/toggle`);
  return res.data;
};


// Delete feature flag
export const deleteFeatureFlag = async (id: number) => {
  const res = await api.delete(`/flags/${id}`);
  return res.data;
};

export const getFeatureFlagById = async(id:number)=>{

  const res = await api.get(
    `/flags/${id}`
  );

  return res.data;

};