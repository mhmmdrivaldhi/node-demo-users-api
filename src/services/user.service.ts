import axios from "axios";
import { config } from "../config/config";

const headers = {
    Accept: 'application/json',
    Authorization: `Bearer ${config.bearerToken}`,
    'X-API-Key': config.apiKey,
    'Content-Type': 'application/json'
};

export const getUsers = async () => {
    try {
        const resp = await axios.get(config.baseUrl, { headers });
        return resp.data;
    } catch (err: any) {
        console.error("ERROR GET USERS:", err.response?.data || err.message);
        throw err;
    }
};

export const createUser = async (user: { name: string; email: string, role: string}) => {
    try {
        const resp = await axios.post(config.baseUrl, user, { headers });
        return resp.data;
    } catch (err: any) {
        console.error("ERROR CREATE USER:", err.response?.data || err.message);
        throw err;
    }
}

export const updateUser = async (id: string, user: { name: string; email: string; role: string }) => {
    try {
        const resp = await axios.put(`${config.baseUrl}?id=${id}`,{ id, ...user }, { headers }
        );
        return resp.data;
    } catch (err: any) {
        console.error("ERROR UPDATE USER:", err.response?.data || err.message);
        throw err;
    }
};

export const deleteUser = async (id: string) => {
    try {
        const resp = await axios.delete(`${config.baseUrl}?id=${id}`,{ headers }
        );
        return resp.data;
    } catch (err: any) {
        console.error("ERROR DELETE USER:", err.response?.data || err.message);
        throw err;
    }
};