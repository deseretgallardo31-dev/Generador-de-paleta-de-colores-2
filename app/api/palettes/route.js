import prisma from '../../../lib/prisma';

export async function POST(req) {
  try {
    const data = await req.json();

    const newPalette = await prisma.palette.create({
      data: {
        name: data.name,
        colors: data.colors, // asumiendo que es un array de strings
      },
    });

    return new Response(JSON.stringify(newPalette), { status: 201 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Error al crear la paleta' }), { status: 500 });
  }
}