const User = require('../models/User');

// GET/users
async function getAllUsers(){
    console.log('fetching all users from db');
     const users = await User.findAll();
     console.log('users fetched: ', users.length);
     return users;
}

// GET/users/id
async function getUserById(id){
    const user = await User.findByPk(id);
    return user;
}

// POST/users
async function createUser(userData){
    const newUser = await User.create(userData);
    return newUser;
}

// PUT/users
async function updateUser(id, userData){
   const [updatedCount] = await User.update(userData, {where: { user_id: id}});
   if(updatedCount === 0) return null;
   return await User.findByPk(id);
}

// DELETE/users/id
async function deleteUser(id){
    const rowsDeleted = await User.destroy({where: { user_id: id}});
    if(rowsDeleted > 0) return true; 
    return false;
}

module.exports = {getAllUsers, getUserById, createUser, updateUser, deleteUser}; // shorthand for {getAllUsers: getAllUsers}