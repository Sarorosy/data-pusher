const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Data Pusher API",
      version: "1.0.0",
      description: "API documentation for Data Pusher project"
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local server"
      }
    ],
  },
  apis: ["./routes/*.js"], // Path to your route files with Swagger comments
};

const specs = swaggerJsdoc(options);

function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
}

module.exports = setupSwagger;
