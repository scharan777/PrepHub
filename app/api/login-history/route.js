import { connectDB } from "@/lib/mongodb";
import LoginLog from "@/models/LoginLog";

export async function GET(req) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    const last = await LoginLog.find({ email })
      .sort({ createdAt: -1 })
      .limit(1);

    return Response.json({
      lastLogin: last[0]?.createdAt || null
    });

  } catch (err) {
    console.log(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
