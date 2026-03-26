import Cookies from 'js-cookie';

export const getToken = () => {
    return Cookies.get('jwtToken');
}

export const setToken = (token) => {
    Cookies.set('jwtToken', token, { expires:  1/24});
}

export const removeToken=()=>{
    Cookies.remove('jwtToken');
}