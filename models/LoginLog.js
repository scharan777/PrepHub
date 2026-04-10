import mongoose from "mongoose";

const LoginLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    email: { type: String, required: true },
    loginTime: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.LoginLog || mongoose.model("LoginLog", LoginLogSchema);
