const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("../config/swagger.json");
const errorHandler = require("./middleware/error");
const seedProducts = require("./node-api/routes/schemaseeds/product");

dotenv.config();
connectDB().then(async () => {
  await seedProducts();
});

process.env.NODE_ENV = process.env.NODE_ENV || "development";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"], // allowed HTTP methods
    credentials: true, // if you need cookies or auth headers
  })
);
app.use(express.json());

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/user"));
app.use("/api/products", require("./routes/product"));
app.use("/api/orders", require("./routes/order"));

// Error middleware LAST
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📘 Swagger UI available at http://localhost:${PORT}/api-docs`);
});
