import ErrorResponse from "../utils/ErrorResponse.js";
import Product from "../models/Product.js";
import catchAsyncErrors from "../middlewares/catchAsyncErrors.js";
import ApiFilters from "../utils/ApiFilters.js";

export const getAllProducts = async (req, res, next) => {
  try {
    const resPerPage = 2;
    const apiFilters = new ApiFilters(Product, req?.query)
      .search()
      .prodFilters()
      .pagination(resPerPage);

    console.log("Start of console");
    console.log("what is the query ", apiFilters.query);
    console.log("end of the above console");

    const products = await apiFilters.query;
    const totalProducts = await Product.countDocuments();

    if (!products?.length) {
      return res.status(400).json({
        success: false,
        message: "Products not found",
      });
    }
    return res.status(200).json({
      success: true,
      resPerPage,
      totalProducts,
      count: products?.length,
      data: products,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: `Error: ${error.message}`,
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    if (!name && !description && !price) {
      return res.status(404).json({
        success: false,
        message: "Product name, description and price are required",
      });
    }

    const product = await Product.create(req.body);
    if (!product) {
      return res.status(400).json({
        success: false,
        message: "Something went wrong",
      });
    }
    return res.status(201).json({
      success: true,
      message: "Product successfully added",
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: `Error ${error.message}`,
    });
  }
};

export const getProduct = catchAsyncErrors(async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product id is required",
      });
    }
    const product = await Product.findById(id);
    if (!product) {
      return next(new ErrorResponse(`Product not found with id of ${id}`, 400));
    }
    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    // next(error);
    next(error);
  }
});

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.param;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product id is required",
      });
    }
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(400).json({
        success: false,
        message: "No product found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Product successfully deleted",
    });
  } catch (error) {
    return res.status(500).json({
      success: true,
      message: `Error: ${error.message}`,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.param;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(400).json({
        success: false,
        message: "No product found",
      });
    }
    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: true,
      message: `Error: ${error.message}`,
    });
  }
};
