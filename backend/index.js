import express from "express";
import "../backend/config/config.js";
import connectionDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/error.js";

connectionDB();

const app = express();

app.use(express.json());

app.use("/api/v1/product", productRoutes);
app.use("/api/v1/admin/product", productRoutes);

app.use("/api/v1/auth", authRoutes);

// error middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(
    `app is running on port ${PORT} in the environemnt ${process.env.NODE_ENV}`,
  );
});

process.on("unhandledRejection", (err) => {
  console.log(
    `Server is shutting down due to unhandled rejection error ${err.message}`,
  );
  server.close(() => {
    process.exit(1);
  });
});
