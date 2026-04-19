import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

// In-memory user store shared reference
// In production, this would query the database via Prisma
let users = [];

// Simple JWT-like token generation (for demo)
function generateToken(user) {
  const payload = {
    id: user.id,
    email: user.email,
    name: user.name,
    iat: Date.now(),
  };
  // Base64 encode (not secure for production — use proper JWT library)
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find user
    const user = users.find((u) => u.email === email);
    if (!user) {
      // For demo, also check if no users exist and create a demo account
      if (email === "demo@regoods.com" && password === "Demo1234") {
        const token = generateToken({
          id: "demo_user",
          email: "demo@regoods.com",
          name: "Demo User",
        });

        return NextResponse.json({
          message: "Login successful",
          token,
          user: {
            id: "demo_user",
            name: "Demo User",
            email: "demo@regoods.com",
            image: null,
          },
        });
      }

      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Compare password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Generate token
    const token = generateToken(user);

    // Return user (without password)
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json({
      message: "Login successful",
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
