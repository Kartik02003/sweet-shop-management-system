import api from "./api";

export const getAllSweets = async () => {
    const response = await api.get("/sweets");
    return response.data;
};

export const purchaseSweet = async (id) => {
    const response = await api.post(`/sweets/${id}/purchase`);
    return response.data;
};

export const addSweet = async (data) => {
    const response = await api.post("/sweets", data);
    return response.data;
};

export const updateSweet = async (id, data) => {
    const response = await api.put(`/sweets/${id}`, data);
    return response.data;
};

export const deleteSweet = async (id) => {
    const response = await api.delete(`/sweets/${id}`);
    return response.data;
};
