// loads Express framework
const express = require('express');

const cors = require('cors'); // cross origin resource sharing, loaded this to allow frontend to send requests as browser blocks them because backend and frontend are on different ports.

// creates instance of Express 
const app = express();

require('dotenv').config(); // for loading .env file as node.js doesn't load it automatically.

const swaggerJsdoc = require('swagger-jsdoc'); // generates Swagger spec from JSDoc comments in our code
const swaggerUi = require('swagger-ui-express'); // serves the UI at a route
const path = require('path'); // used in swagger configuration

// allowing frontend origin here
app.use(cors({
    origin: "http://localhost:5173", // this is our react app url
    credentials: true // as we are using headers (for cookies also) so credential should be true.
}));


app.use(express.json()); // this is body parser also called as middleware


// import routes
const userRoutes = require('./routes/userRoutes'); 
const authRoutes = require('./routes/authRoutes');
const demoProtectedRoutes = require('./routes/demoProtectedRoutes');
const workspaceRoutes = require("./routes/workspaceRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
const requestRoutes = require("./routes/requestRoutes");
const requestHeaderRoutes = require("./routes/requestHeaderRoutes");
const requestBodyRoutes = require("./routes/requestBodyRoutes");
const environmentRoutes = require("./routes/environmentRoutes");
const environmentVariableRoutes = require("./routes/environmentVariableRoutes");
const historyRoutes = require("./routes/historyRoutes");

//  mounts user routes at /api, mount means to attach it to a specific path
app.use('/api' , userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', demoProtectedRoutes);
app.use("/api", workspaceRoutes);
app.use("/api", collectionRoutes);
app.use("/api", requestRoutes);
app.use("/api", requestHeaderRoutes);
app.use("/api", requestBodyRoutes);
app.use("/api", environmentRoutes);
app.use("/api", environmentVariableRoutes);
app.use("/api", historyRoutes);



// swagger configuration

const swaggerOptions ={
    definition:{
        openapi: '3.0.0', // open api version
        info: {
            title: 'Postman_clone_API',
            version: '1.0.0',
            description: 'API documentation for Postman Clone'
        },
        servers: [
            {
                url: 'http://localhost:3000/api', // base url
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        }
    },
    apis: [path.join(__dirname, './routes/*.js')],  // Scans for all files in routes for swagger annotations
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// swagger route
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


module.exports = app; // exports app for server.js