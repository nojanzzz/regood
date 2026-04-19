import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

// In-memory user store (will be replaced with Prisma + Supabase)
// This is a temporary solution for demo purposes
let users = [];

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // Check if email exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = {
      id: `user_${Date.now()}`,
      name,
      email,
      password: hashedPassword,
      image: null,
      createdAt: new Date().toISOString(),
    };

    users.push(user);

    // Return success (without password)
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json(
      { message: "Account created successfully", user: userWithoutPassword },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
