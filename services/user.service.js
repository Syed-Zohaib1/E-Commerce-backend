import Cart from "../model/cart.js";
import User from "../model/userSchema.js";

export const register = async (data) => {
  try {
    const { name, email, password } = data;
    const userExist = await User.findOne({ email: email });
    if (userExist) {
      return { message: "User already exists" };
    }
    const user = await User.create({
      name: name,
      email: email,
      password: password,
    });
    const cart = await Cart.create({
      userId: user._id,
    });
    return { user, cart };
  } catch (error) {
    throw error;
  }
};

export const login = async (data) => {
  try {
    const { email, password } = data;
    const user = await User.findOne({ email: email });
    if (!user) {
      return { message: "User does not Exist!" };
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return { message: "Invalid password" };
    }

    return { user };
  } catch (error) {
    throw error;
  }
};

export const getAllUsers = async () => {
  try {
    const users = await User.find();
    if (!users || users.length <= 0) {
      return { message: "NO Users!" };
    }
    return users;
  } catch (error) {
    throw error;
  }
};
