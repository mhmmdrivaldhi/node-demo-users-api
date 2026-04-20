import { Request, Response } from "express";
import { createUser, deleteUser, getUsers, updateUser } from "../services/user.service";

export const getUsersController = async (req: Request, res: Response) => {
    try {
        const users = await getUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetching Data" });
    }
}

export const createUserController = async (req: Request, res: Response) => {
    try {
        const { name, email, role } = req.body;
        if (!name || !email || !role) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const user = await createUser({ name, email, role });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ error: "Failed to create user" });
        return;
    }
}

export const updateUserController = async (req: Request, res: Response) => {
    try {
        const id = Number(req.query.id);

        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid user ID" });
        }

        const user = await updateUser(id.toString(), req.body);

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: "Failed to update user" });
    }
};

export const deleteUserController = async (req: Request, res: Response) => {
    try {
        const id = Number(req.query.id);

        if (isNaN(id)) {
            return res.status(400).json({ error: "Invalid user ID" });
        }

        await deleteUser(id.toString());

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete user" });
    }
};