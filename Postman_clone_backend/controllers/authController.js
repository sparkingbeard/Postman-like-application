const authService = require('../services/authService');

async function registerUser(req, res) {

    try {
        const user = await authService.registerUser(req.body);      
        return res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

async function loginUser(req, res) {

    try {
        const { user_id, email, token } = await authService.loginUser(req.body);
        res.status(200).json({
            message: "user login successfull", user: { user_id, email },
            token
        }
        );

    } catch (error) {
        console.log(error)
        res.status(401).json({ message: "invalid Credentials" });
    }
};

module.exports = { registerUser, loginUser };