import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getPrisma } from "@/lib/prisma";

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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const prisma = getPrisma();

    if (prisma) {
      // Database mode
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        return NextResponse.json(
          { error: "An account with this email already exists" },
          { status: 409 }
        );
      }

      const user = await prisma.user.create({
        data: { name, email, password: hashedPassword },
      });

      const { password: _, ...safe } = user;
      return NextResponse.json(
        { message: "Account created successfully", user: safe },
        { status: 201 }
      );
    } else {
      // In-memory fallback (demo mode)
      if (!globalThis.__regoodsUsers) globalThis.__regoodsUsers = [];

      const existing = globalThis.__regoodsUsers.find((u) => u.email === email);
      if (existing) {
        return NextResponse.json(
          { error: "An account with this email already exists" },
          { status: 409 }
        );
      }

      const user = {
        id: `user_${Date.now()}`,
        name,
        email,
        password: hashedPassword,
        createdAt: new Date().toISOString(),
      };
      globalThis.__regoodsUsers.push(user);

      const { password: _, ...safe } = user;
      return NextResponse.json(
        { message: "Account created successfully", user: safe },
        { status: 201 }
      );
    }
  } catch (error) {
    console.error("Registration error:", error);
    if (error?.code === "P2002") {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
