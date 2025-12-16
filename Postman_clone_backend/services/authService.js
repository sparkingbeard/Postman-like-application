const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// register new user
async function registerUser(data) {
    // collected email and password from data
    const { email, password } = data;
    // hashed the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // store hashedPassword in db
    const user = await User.create({
        email: email,
        password_hash: hashedPassword
    });
    
    const user_id = user.user_id;
    const email_id = user.email;
    return {user_id, email_id}; // returning user to end the service and because controller should know what obj was created, I have also stripped the password from the object and sent only email as we don't need to send password to the frontend for obvious security reasons.
}

// login user function

async function loginUser(data) {
    const {email: inputEmail, password} = data;

    // verify email
    const user = await User.findOne({where:{email: inputEmail}});
    console.log(user);
    // avoiding revealing whether user exists by sending Invalid credential message instead of user not found or wrong email.
    if(!user) throw new Error("Invalid credentials");
    
    // then we will verify password entered by user
    const checkPass = await bcrypt.compare(password, user.password_hash);
    if(!checkPass) throw new Error("Invalid credentials");

    console.log('JWT_SECRET:', process.env.JWT_SECRET);

    // generate token
    const token = jwt.sign(
            {id: user.user_id, email: user.email}, // payload
            process.env.JWT_SECRET, // secret
            {expiresIn: "1h"}     // options => sets the expiry for token
    );
    // returning safe fields plus token
    const {user_id, email} = user;
    return {user_id, email, token};
}

module.exports = {registerUser, loginUser};