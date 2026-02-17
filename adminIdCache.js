import User from "./model/userSchema.js";
let ADMIN_ID = null;

export const loadAdminId = async () => {
  const admin = await User.findOne({ role: "admin" }).select("_id");
  if (!admin) throw new Error("Admin not found");
  ADMIN_ID = admin._id.toString();
  console.log("Admin cached:", ADMIN_ID);
};

export const getAdminId = () => {
  if (!ADMIN_ID) throw new Error("Admin ID not loaded");
  return ADMIN_ID;
};
