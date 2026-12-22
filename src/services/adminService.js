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
  return response.data;
};

const suspendUser = async (userId, suspended) => {
  const response = await api.put(`/admins/user/${userId}/suspend`, { suspended })
  return response.data
}

const createCard = async (userId, formData) => {
  const response = await api.post(`/admins/card/${userId}`, formData)
  return response.data
}

const getAllCards = async () => {
  const response = await api.get("/admins/card")
  return response.data
}

const updateCardStatus = async (cardId, formData) => {
  const response = await api.put(`/admins/card/${cardId}/status`, formData)
  return response.data
}

const creditStats = async () => {
  const response = await api.get("/admins/stat/credit")
  return response.data
}

const createPrize = async (formData) => {
  const response = await api.post("/admins/prize", formData)
  return response.data
}

const getPrizes = async () => {
  const response = await api.get("/admins/prize")
  return response.data
}

const drawPrize = async (prizeId) => {
  const response = await api.put(`/admins/prize/${prizeId}/draw`)
  return response.data
}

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
  sumCheckings,
  sumSavings,
  suspendUser,
  createCard,
  getAllCards,
  updateCardStatus,
  creditStats,
  createPrize,
  getPrizes,
  drawPrize,
};
