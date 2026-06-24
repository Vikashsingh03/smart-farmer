import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { name, email, password, phone, state } = await req.json();

    if (!name || !email || !password)
      return NextResponse.json(
        { error: "All fields required" },
        { status: 400 },
      );

    await connectDB();

    const existing = await User.findOne({ email });
    if (existing)
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 },
      );

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      phone,
      state,
    });

    return NextResponse.json({
      message: "Account created successfully!",
      userId: user._id,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
