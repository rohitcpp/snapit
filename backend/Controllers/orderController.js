const productModel = require("../models/productModel");
const orderModel = require("../models/orderModel");
const sendError = require("../utils/sendError");

const newOrder = async (req, res) => {
  try {
    const { cartItems, shippingInfo, userId, total } = req.body;
    // Validate required fields
    if (!userId) return sendError(res, 400, "User ID is required");
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) return sendError(res, 400, "Cart items are required");
    if (!shippingInfo || !shippingInfo.address || !shippingInfo.city || !shippingInfo.mobileNumber || !shippingInfo.pinCode) {
      return sendError(res, 400, "Complete shipping info is required");
    }
    if (!total || isNaN(total)) return sendError(res, 400, "Total is required and must be a number");

    // Map cartItems to match orderItems schema
    const orderItems = cartItems.map(item => ({
      name: item.name,
      quantity: item.quantity,
      rate: item.rate,
      image: item.imagePath || ""
    }));

    const newOrder = await orderModel.create({
      user: userId,
      shippingInfo: shippingInfo,
      total: total,
      orderItems
    });
    await updateStock(cartItems);
    res.status(200).json({
      success: true,
      newOrder,
    });
  } catch (error) {
    // Provide clear error message for frontend
    sendError(res, 400, error.message || "Order creation failed");
  }
};

//update stock
const updateStock = (cartItems) => {
  cartItems.map(async (item) => {
    const product = await productModel.findById(item.id);
    product.stocks = product.stocks - item.quantity;
    await product.save();
  });
};

//Get Customer Orders
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    if (userId) {
      const orders = await orderModel.find({ user: userId }).sort({ _id: -1 });
      res.status(200).json({
        success: true,
        message: "Orders Get SuccessFully",
        myOrders: orders,
      });
    } else {
      sendError(res, 400, "Invalid User Id ");
    }
  } catch (error) {
    sendError(res, 400, "Somethings Is Wrong..!!");
  }
};

//Get Customer Order Details
const getOrderDetails = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (orderId) {
      const order = await orderModel.findById(orderId);
      res.status(200).json({
        success: true,
        order,
      });
    } else {
      sendError(res, 400, "Invalid OrderId..!!");
    }
  } catch (error) {
    console.log(error.message);
    sendError(res, 400, "Somethings Is Wrong..!!");
  }
};

//get all orders admin
const adminAllOrders = async (req, res) => {
  try {
    const OrdersCount = await orderModel.find().countDocuments();
    const AllOrders = await orderModel
      .find()
      .sort({ _id: -1 })
      .populate("user");
    res.status(200).json({
      success: true,
      AllOrders,
      OrdersCount,
      message: "All Orders Get SuccessFully..!!",
    });
  } catch (error) {
    console.log(error);
    sendError(res, 400, "Somethings Went's Wrong..!!");
  }
};

//Admin Update Order
const AdminUpdateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    if (orderId) {
      const updatedOrder = await orderModel.findById(orderId);
      updatedOrder.status = req.body.oStatus;
      await updatedOrder.save();
      res.status(200).json({
        success: true,
        message: "Order Updated..!!",
        updatedOrder,
      });
    } else {
      sendError(res, 404, "Order Id Not Found");
    }
  } catch (error) {
    console.log(error.message);
    sendError(res, 400, "Somethings Went,s To Wrong..!!");
  }
};

module.exports = {
  newOrder,
  getMyOrders,
  getOrderDetails,
  adminAllOrders,
  AdminUpdateOrder,
};
