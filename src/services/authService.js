
import api from './api'

async function signUp(formData) {
    const response = await api.post('/auth/sign-up', formData)
}

async function signIn(formData) {
    const response = await api.post('/auth/sign-in', formData)
    localStorage.setItem('token', response.data.accessToken);
    return response.data.user
}


async function getCurrentUser() {

    const response = await api.get(
        "/auth/me"
    );


    return response.data;

}



function logout() {

    localStorage.removeItem("token");

}

async function changePassword(formData) {
    const response = await api.put('/auth/password', formData)
    return response.data
}

async function changeEmail(formData) {
    const response = await api.put('/auth/email', formData)
    return response.data
}

export {
    signUp,
    signIn,
    getCurrentUser,
    logout,
    changeEmail,
    changePassword
};

