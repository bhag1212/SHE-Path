import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword, createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      email,
      password,
      fullName,
      phone,
      address,
      city,
      state,
      pincode,
      highestDegree,
      institution,
      graduationYear,
      fieldOfStudy,
    } = body;

    if (!email || !password || !fullName) {
      return NextResponse.json(
        { error: "Email, password and full name are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 400 });
    }

    const hashed = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email: email.trim().toLowerCase(),
        password: hashed,
        fullName: String(fullName).trim(),
        phone: phone ? String(phone).trim() : null,
        address: address ? String(address).trim() : null,
        city: city ? String(city).trim() : null,
        state: state ? String(state).trim() : null,
        pincode: pincode ? String(pincode).trim() : null,
        highestDegree: highestDegree ? String(highestDegree).trim() : null,
        institution: institution ? String(institution).trim() : null,
        graduationYear: graduationYear ? String(graduationYear).trim() : null,
        fieldOfStudy: fieldOfStudy ? String(fieldOfStudy).trim() : null,
      },
    });

    await createSession(user.id);
    return NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
