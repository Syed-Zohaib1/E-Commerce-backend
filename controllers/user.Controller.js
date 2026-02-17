import { register, login, getAllUsers } from "../services/user.service.js";
import { mergeCartService } from "../services/cart.service.js";
export const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const data = { name, email, password };
    const result = await register(data);
    if (result?.message) {
      return res.status(400).json({ message: result.message });
    }
    return res.status(201).json({
      message: "Registered Successfully!",
      result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Registeration Failed!",
      error: error.message,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password, cartProducts } = req.body;
    const data = { email, password };
    const result = await login(data);
    if (result.message) {
      return res.status(400).json({ message: result.message });
    }
    const token = await result.user.generateToken();
    const dataMerge = { existedUser: result.user._id, cartProducts };

    if (!result.user._id) {
      return res.status(400).json({
        success: false,
        message: "Failed to merge Cart!",
        error: error.message,
      });
    }
    const mergedData = await mergeCartService(dataMerge);
    res.status(200).json({
      success: true,
      message: "Login Successfully!",
      token: token,
      user: {
        id: result.user._id,
        email: result.user.email,
        name: result.user.name,
        role: result.user.role,
      },
      cart: mergedData,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const userController = async (req, res) => {
  try {
    const result = await getAllUsers();
    if (result.message) {
      return res.status(400).json({ message: result.message });
    }
    res.status(200).json({ success: true, result });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Maybe Internel server error!",
      error: error.message,
    });
  }
};
