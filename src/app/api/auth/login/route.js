import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { setSession } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

const DEMO_EMAIL = "demo@regoods.com";
const DEMO_PASSWORD = "Demo1234";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    let user;
    const prisma = getPrisma();

    if (prisma) {
      // Database mode
      user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return NextResponse.json(
          { error: "Invalid email or password" },
          { status: 401 }
        );
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return NextResponse.json(
          { error: "Invalid email or password" },
          { status: 401 }
        );
      }
    } else {
      // In-memory / demo mode
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        user = { id: "demo_user", name: "Demo User", email: DEMO_EMAIL };
      } else {
        if (!globalThis.__regoodsUsers) globalThis.__regoodsUsers = [];
        user = globalThis.__regoodsUsers.find((u) => u.email === email);

        if (!user) {
          return NextResponse.json(
            { error: "Invalid email or password" },
            { status: 401 }
          );
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
          return NextResponse.json(
            { error: "Invalid email or password" },
            { status: 401 }
          );
        }
      }
    }

    // Set HttpOnly session cookie
    const token = await setSession(user);

    const { password: _, ...safe } = user;
    return NextResponse.json({
      message: "Login successful",
      token,
      user: safe,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
