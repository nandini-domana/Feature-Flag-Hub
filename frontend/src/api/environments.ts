import api from "./axios";


export const getEnvironments = async () => {
  const res = await api.get("/environments/");
  return res.data;
};


export const createEnvironment = async (data:any) => {
  const res = await api.post("/environments/", data);
  return res.data;
};


export const updateEnvironment = async (
  id:number,
  data:any
) => {
  const res = await api.put(`/environments/${id}`, data);
  return res.data;
};


export const deleteEnvironment = async (
  id:number
) => {
  const res = await api.delete(`/environments/${id}`);
  return res.data;
};