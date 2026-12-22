import api from "./api";

const signUp = async (formData) => {
  const response = await api.post(`/admins/user`, formData);

  return response.data;
};

const createChecking = async (userId, formData) => {
  const response = await api.post(`/admins/checking/${userId}`, formData);

  return response.data;
};

const createSavings = async (userId, formData) => {
  const response = await api.post(`/admins/savings/${userId}`, formData);

  return response.data;
};

const getAllUsers = async () => {
  const response = await api.get("/admins/user");

  return response.data;
};

const getUserDetails = async (userId) => {
  const response = await api.get(`/admins/user/${userId}`);

  return response.data;
};

const deleteChecking = async (userId) => {
  const response = await api.delete(`/admins/checking/${userId}`);

  return response.data;
};

const deleteSavings = async (userId) => {
  const response = await api.delete(`/admins/savings/${userId}`);

  return response.data;
};

const addMoney = async (formData) => {
  const response = await api.put(`/admins/transfer`, formData);

  return response.data;
};

const getAllTransations = async () => {
  const response = await api.get("/admins/transfer");

  return response.data;
};

const sumCheckings = async () => {
  const response = await api.get("/admins/stat/checking");

  return response.data;
};

const sumSavings = async () => {
  const response = await api.get("/admins/stat/savings");
};
export {
  signUp,
  createChecking,
  createSavings,
  getAllUsers,
  getUserDetails,
  deleteChecking,
  deleteSavings,
  addMoney,
  getAllTransations,
};
