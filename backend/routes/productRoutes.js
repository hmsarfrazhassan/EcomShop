import express from "express";
import {
  getAllProducts,
  createProduct,
  getProduct,
  deleteProduct,
  updateProduct,
} from "../controllers/productControllers.js";
const router = express.Router();

router.route("/").get(getAllProducts);
router.route("/:id").get(getProduct);
router.route("/:id").delete(deleteProduct);
router.route("/:id").put(updateProduct);
router.route("/").post(createProduct);

export default router;
