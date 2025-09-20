import User from "../models/user.model.js"

export async function getUsers(){
    const dataUsers = await User.findAll();
    return dataUsers;
}

export async function deleteUser(id){
    const userDelete = await User.destroy(
        {
            where: {
                id,
            }
        }
    )
    return userDelete;
}

export async function addUser(user){
    const newUser = await User.create(user);
    return newUser
}