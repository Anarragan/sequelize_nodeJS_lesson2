import { Router } from "express";
import { deleteUser, getUsers, addUser } from "../controllers/user.controller.js";

const usersRoutes = Router();

usersRoutes.get('/', async (req, res) => {
    const data = await getUsers();
    res.status(200).json(getUsers());
})
usersRoutes.delete('/:id', async (req, res) => {
    const {id} = req.params
    const data = await deleteUser(id);

    res.status(204).json(data);
})

usersRoutes.post('/', async (req, res)=>{
    const {name, email} = req.body

    const user = {
        name,
        email
    }

    const data = await addUser(user)

    return res.status(200).json(data)
})

export default usersRoutes;