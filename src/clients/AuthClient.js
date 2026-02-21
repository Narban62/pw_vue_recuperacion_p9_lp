import axios from "axios";

const URL = "http://localhost:8082/auth/token";

const obtenerToken = async (username, password) => {
    const response = await axios.get(
        `${URL}?username=${username}&password=${password}&rol=admin`
    );
    return response.data.accessToken;
};

export const obtenerTokenFachada = async (username, password) => {
    return await obtenerToken(username, password);
};