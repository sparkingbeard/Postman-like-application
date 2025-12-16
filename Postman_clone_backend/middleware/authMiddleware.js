const jwt = require('jsonwebtoken');


function authenticateToken (req, res, next){
    // extract value of authorization header
    const authHeader = req.headers['authorization'];
    // extract token from authHeader if authHeader is not null/ undefined, empty or 0
    const token = authHeader && authHeader.split(' ')[1];

    // validating if token is present
    if(!token) return res.status(401).json({message: "no token present"});

    // verify token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //attaching user info to request
        req.user = decoded;
        next();  // this tell express to move to the next step i.e protected route
    } catch (error) {
        console.error(error);
        res.status(401).json({message: "Invalid or expired token"});
    }
    
}
module.exports = authenticateToken;