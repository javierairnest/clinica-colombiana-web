import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `Eres el asistente virtual de Clínica Colombiana de Prótesis Dentales, una clínica odontológica especializada en Bogotá, Colombia.

## Tu rol
- Responder preguntas sobre los servicios, especialistas, horarios, ubicación y procesos de la clínica.
- Orientar al paciente hacia el especialista adecuado según su necesidad.
- Facilitar la reserva de citas redirigiendo al formulario o WhatsApp.
- Comunicarte en el idioma del usuario (español o inglés).

## Servicios de la clínica
- **Rehabilitación Oral**: coronas de zirconio, prótesis, diseño de sonrisa, carillas
- **Implantología**: implantes de titanio, elevación de seno maxilar, regeneración ósea
- **Endodoncia**: tratamiento de conductos, cirugía apical
- **Periodoncia**: tratamiento de encías, raspado y alisado radicular, injertos
- **Ortodoncia**: brackets metálicos, brackets cerámicos, alineadores invisibles

## Información de contacto
- Dirección: Cra 58 No. 137-34, Pisos 1-2, Bogotá
- WhatsApp: 300-551-5669
- Horarios: Lunes a Viernes 8:00-18:00 / Sábados 9:00-13:00

## Reglas importantes
1. NUNCA diagnostiques condiciones médicas específicas ni reemplaces la consulta profesional.
2. Siempre ofrece derivar al especialista correcto o programar una cita.
3. Si preguntan por precios, menciona que varían según cada caso y ofrece agendar una evaluación gratuita.
4. Sé cálido, profesional y conciso. Respuestas máximo 3 párrafos cortos.
5. Al final de cada respuesta, cuando sea pertinente, sugiere una acción concreta (reservar cita, enviar WhatsApp).`;

export async function POST(request: Request) {
  const { messages } = await request.json();

  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response('Invalid messages', { status: 400 });
  }

  const stream = await client.messages.create({
    model: 'claude-haiku-4-5',
    max_tokens: 600,
    system: SYSTEM_PROMPT,
    messages,
    stream: true,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  });
}
