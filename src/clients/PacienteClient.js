import axios from "axios";

const URL = "http://localhost:8081/recuperacion/api/v1.0/pacientes";

const obtenerTokenHeader = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

const consultarTodos = async () => {
    const response = await axios.get(URL, obtenerTokenHeader());
    return response.data;
};

const consultarPorLink = async (link) => {
    const response = await axios.get(link, obtenerTokenHeader());
    return response.data;
};

export const consultarTodosFachada = async () => {
    return await consultarTodos();
};

export const consultarPorLinkFachada = async (link) => {
    return await consultarPorLink(link);
};