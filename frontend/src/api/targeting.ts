import api from "./axios";


// Get whitelist users for a flag
export const getWhitelistUsers = async (flagId:number) => {

  const res = await api.get(
    `/feature-flags/${flagId}/users`
  );

  return res.data;

};


// Add user to whitelist
export const addWhitelistUser = async (
  flagId: number,
  userId: number
) => {

  const res = await api.post(
    `/feature-flags/${flagId}/users?user_id=${userId}`
  );

  return res.data;

};



// Get available groups
export const getGroups = async () => {

  const res = await api.get(
    "/groups/"
  );

  return res.data;

};



// Add group targeting
export const addGroupTarget = async (
  flagId:number,
  groupId:number
) => {

  const res = await api.post(
    `/groups/${flagId}`,
    null,
    {
      params:{
        group_id: groupId
      }
    }
  );

  return res.data;
};

export const createGroup = async (
  data:any
) => {

  const res = await api.post(
    "/groups/",
    data
  );

  return res.data;

};

export const getTargetingRules = async (
  flagId:number
) => {

  const res = await api.get(
    `/feature-flags/${flagId}/rules`
  );

  return res.data;

};



export const createTargetingRule = async (
  flagId:number,
  data:any
) => {

  const res = await api.post(
    `/feature-flags/${flagId}/rules`,
    data
  );

  return res.data;

};



export const deleteTargetingRule = async (
  ruleId:number
) => {

  const res = await api.delete(
    `/targeting-rules/${ruleId}`
  );

  return res.data;

};

export const deleteWhitelistUser = async (
  flagId: number,
  userId: number
) => {
  const res = await api.delete(
    `/feature-flags/${flagId}/users/${userId}`
  );

  return res.data;
};

export const deleteGroup = async (
  groupId: number
) => {

  const res = await api.delete(
    `/groups/${groupId}`
  );

  return res.data;

};