import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

// 👉 POST: guardar paleta
export async function POST(request) {
  try {
    const body = await request.json();

    // Validación básica
    if (!body.colors || !Array.isArray(body.colors)) {
      return NextResponse.json(
        { error: "Formato inválido, se esperaba un array de colores" },
        { status: 400 }
      );
    }

    const saved = await prisma.palette.create({
      data: {
        name: body.name ?? "Paleta",
        colors: JSON.stringify(body.colors),
      },
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    console.error("Error POST /api/palettes:", err);
    return NextResponse.json(
      { error: "Error en el servidor" },
      { status: 500 }
    );
  }
}

// 👉 GET: listar paletas (por si lo ocupas después)
export async function GET() {
  try {
    const palettes = await prisma.palette.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      palettes.map((p) => ({
        ...p,
        colors: JSON.parse(p.colors),
      }))
    );
  } catch (err) {
    console.error("Error GET /api/palettes:", err);
    return NextResponse.json(
      { error: "Error en el servidor" },
      { status: 500 }
    );
  }
}