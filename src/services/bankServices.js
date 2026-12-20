import api from './api'

async function createCheckingAccount() {
    const response = await api.post('/checkings')
    return response.data
}

async function getCheckingAccount() {
    const response = await api.get('/checkings/details')
    return response.data
}

export {
    createCheckingAccount,
    getCheckingAccount
}