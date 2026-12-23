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
    const response = await api.put("/transfers/checkings", form);
}

async function getMyTransfers() {
    const response = await api.get("/transfers");
    return response.data;
}
async function deleteaccount() {
    await api.delete("/checkings")
}

async function createSavingsAccount() {
    const response = await api.post('/savings')
    return response.data
}

async function getSavingsAccount() {
    const response = await api.get('/savings/details')
    return response.data
}

async function sendSavingsMoney(form) {
    const response = await api.put("/transfers/savings", form);
}

async function deleteSavingsaccount() {
    await api.delete("/savings")
}


async function getMyCards() {
    const response = await api.get('/cards')
    return response.data
}

async function requestCreditCard() {
    const response = await api.post('/cards/credit')
    return response.data
}

async function getPrizeInfo() {
    const response = await api.get('/prizes')
    return response.data
}

async function deleteCard(cardId) {
    await api.delete(`/cards/${cardId}`)
}

async function createDebit() {
    const response = await api.post('/cards/debit')
    return response.data
}

export {
    getMyCards,
    requestCreditCard,
    getPrizeInfo,
    createCheckingAccount,
    getCheckingAccount,
    sendMoney,
    getMyTransfers,
    deleteaccount,
    createSavingsAccount,
    deleteSavingsaccount,
    getSavingsAccount,
    sendSavingsMoney,
    deleteCard,
    createDebit
}