import api from './api'

async function createCheckingAccount() {
    const response = await api.post('/chekings')
    return response.data
}

async function getCheckingAccount() {
    const response = await api.get('/chekings/details')
    return response.data
}

export {
    createCheckingAccount,
    getCheckingAccount
}