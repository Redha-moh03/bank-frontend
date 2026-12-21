import api from './api'

async function createCheckingAccount() {
    const response = await api.post('/checkings')
    return response.data
}

async function getCheckingAccount() {
    const response = await api.get('/checkings/details')
    return response.data
}

async function sendMoney(form) {
    const response = await api.post("/transfers", form);
}

async function getMyTransfers() {
    const response = await api.get("/transfers");
    return response.data;
}
async function deleteaccount() {
    await api.delete("/checkings")
}

export {
    createCheckingAccount,
    getCheckingAccount,
    sendMoney,
    getMyTransfers,
    deleteaccount
}