import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, projectType, message } = await request.json();

    const data = await resend.emails.send({
      from: 'Portfolio <Bcjonathan99@gmail.com>', // Luego lo cambias por tu dominio
      to: ['red3destudios@gmail.com'], // Donde quieres recibir las notificaciones
      subject: `Nuevo Proyecto: ${projectType} - ${name}`,
      html: `
        <h1>Nuevo mensaje de contacto</h1>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Tipo de Proyecto:</strong> ${projectType}</p>
        <p><strong>Mensaje:</strong> ${message}</p>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}