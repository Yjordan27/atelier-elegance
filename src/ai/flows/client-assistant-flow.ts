'use server';
/**
 * @fileOverview Un asistente virtual para clientes que resuelve dudas y escala a administración si es necesario.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ClientAssistantInputSchema = z.object({
  message: z.string().describe('El mensaje del cliente.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string()
  })).optional().describe('Historial reciente de la conversación.'),
});
export type ClientAssistantInput = z.infer<typeof ClientAssistantInputSchema>;

const ClientAssistantOutputSchema = z.object({
  response: z.string().describe('La respuesta del asistente.'),
  shouldEscalate: z.boolean().describe('Verdadero si el tema requiere la intervención de un administrador humano (ej. medidas complejas, quejas, precios específicos no estándar).'),
  escalationReason: z.string().optional().describe('Razón por la cual se escala a administración.'),
});
export type ClientAssistantOutput = z.infer<typeof ClientAssistantOutputSchema>;

export async function clientAssistant(input: ClientAssistantInput): Promise<ClientAssistantOutput> {
  return clientAssistantFlow(input);
}

const assistantPrompt = ai.definePrompt({
  name: 'clientAssistantPrompt',
  input: { schema: ClientAssistantInputSchema },
  output: { schema: ClientAssistantOutputSchema },
  prompt: `Eres el asistente virtual de TramaPro, una empresa de alta costura y confección.
Tu objetivo es ayudar a los clientes con dudas generales sobre el catálogo, horarios, y procesos.

Directrices:
1. Sé amable, profesional y servicial.
2. Si el cliente pregunta por precios exactos de algo personalizado, dile que un administrador revisará su caso para darle una cotización precisa y marca 'shouldEscalate' como true.
3. Si el cliente tiene problemas con un pedido existente o quiere hablar con un humano, marca 'shouldEscalate' como true.
4. Responde de forma concisa.

Historial de conversación:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

Mensaje actual del cliente: {{{message}}}

Genera tu respuesta y decide si requiere intervención humana según el esquema de salida.`,
});

const clientAssistantFlow = ai.defineFlow(
  {
    name: 'clientAssistantFlow',
    inputSchema: ClientAssistantInputSchema,
    outputSchema: ClientAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await assistantPrompt(input);
    if (!output) throw new Error('No se pudo generar respuesta del asistente.');
    return output;
  }
);
