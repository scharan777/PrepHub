import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import LoginLog from "@/models/LoginLog";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return Response.json({ error: "Invalid password" }, { status: 401 });
    }

    // ---- STORE LOGIN ACTIVITY ----
    await LoginLog.create({
      userId: user._id,
      email: user.email,
    });

    // Generate token (optional)
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return Response.json(
  {
    message: "Login successful",
    token,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    }
  },
  { status: 200 }
);


  } catch (error) {
    console.log("Login API Error:", error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
