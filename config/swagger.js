const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Backend API",
      version: "1.0.0",
      description: "Node.js Express MongoDB API with JWT Authentication"
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server"
      }
    ],
    
  },

  apis: [
    "./routes/*.js",
    "./routes/**/*.js"
  ]
};

module.exports = swaggerJSDoc(options);
