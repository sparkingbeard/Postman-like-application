
const userService = require('../services/userService');
//handles GET/users
exports.getAllUsers = async (req, res)=>{
    try{
    const users = await userService.getAllUsers();
    res.json(users);
    }catch(err){
    res.status(500).json({error: err.message});
    }
};
//handles GET/users/id
exports.getUserById = async (req, res) => {
    try{
    const user = await userService.getUserById(req.params.id);
    if(user === null) return res.status(404).json({message: 'user not found'});
    return res.status(200).json(user);
    }catch(err){
        return res.status(500).json({error: err.message});
    }
};
// handles POST/users
exports.createUser = async (req, res)=>{
    try{
    const newUser = await userService.createUser(req.body);
    return res.status(201).json(newUser);         // status 201 -> Created, usually sent with post method
    }catch(err){
        res.status(400).json({error:err.message}); // status 400 -> Bad request
    }
};
// handles PUT/users
exports.updateUser = async (req,res) =>{
    try{
        const updatedUser = await userService.updateUser(req.params.id, req.body);
        console.log(updatedUser);
        if(!updatedUser) return res.status(404).json({message: 'user not found'});
        return res.status(200).json(updatedUser);
    }catch(err){
        return res.status(400).json({error: err.message});
    }
};
// handles DELETE/users/id
exports.deleteUser = async (req, res) =>{
    try{
    const deletedUser = await userService.deleteUser(req.params.id);
    if(!deletedUser) return res.status(404).json({message: 'User not found'});
     return res.status(200).json({message: 'User deleted successfully'});
    }catch(err){
        res.status(500).json({error:err.message});
    }
}