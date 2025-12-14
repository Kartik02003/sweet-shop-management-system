import api from "./api";

// ADMIN – get all orders
export const getAllOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

export const placeOrder = async (sweetId, quantity) => {
    const response = await api.post("/orders", {
        sweetId,
        quantity,
    });
    return response.data;
};

export const getMyOrders = async () => {
    const response = await api.get("/orders/my");
    return response.data;
};