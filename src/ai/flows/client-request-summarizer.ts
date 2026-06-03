'use server';
/**
 * @fileOverview This file implements a Genkit flow to summarize client requests.
 *
 * - clientRequestSummarizer - A function that summarizes a client's project request.
 * - ClientRequestSummarizerInput - The input type for the clientRequestSummarizer function.
 * - ClientRequestSummarizerOutput - The return type for the clientRequestSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClientRequestSummarizerInputSchema = z.object({
  detailedDescription: z
    .string()
    .describe('Detailed description of the client request.'),
  requestType: z
    .string()
    .describe('Type of service requested (e.g., Confección nueva, Arreglo).'),
  urgency: z
    .string()
    .describe('Urgency level of the request (e.g., Normal, Urgente, Muy urgente).'),
  additionalInfo: z
    .string()
    .optional()
    .describe('Any other relevant information provided by the client, such as measures or observations.'),
  attachmentsSummary: z
    .string()
    .optional()
    .describe(
      'A summary of attached files (e.g., "3 photos, 1 video, 2 PDF designs").'
    ),
});
export type ClientRequestSummarizerInput = z.infer<
  typeof ClientRequestSummarizerInputSchema
>;

const ClientRequestSummarizerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the client request.'),
  serviceType: z.string().describe('The identified type of service requested.'),
  keyRequirements: z
    .string()
    .describe('Key requirements extracted from the detailed description.'),
  urgencyLevel: z
    .string()
    .describe('The identified urgency level of the request.'),
});
export type ClientRequestSummarizerOutput = z.infer<
  typeof ClientRequestSummarizerOutputSchema
>;

export async function clientRequestSummarizer(
  input: ClientRequestSummarizerInput
): Promise<ClientRequestSummarizerOutput> {
  return clientRequestSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clientRequestSummarizerPrompt',
  input: {schema: ClientRequestSummarizerInputSchema},
  output: {schema: ClientRequestSummarizerOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing client requests for a tailoring and garment manufacturing business.
Your goal is to provide a concise summary of the client's request, highlighting the type of service, key requirements, and urgency.

Client Request Details:
Request Type: {{{requestType}}}
Urgency: {{{urgency}}}
Detailed Description: {{{detailedDescription}}}
{{#if additionalInfo}}Additional Information: {{{additionalInfo}}}
{{/if}}{{#if attachmentsSummary}}Attachments: {{{attachmentsSummary}}}
{{/if}}

Please provide a summary of the request, extracting the service type, key requirements, and urgency level as distinct fields.`,
});

const clientRequestSummarizerFlow = ai.defineFlow(
  {
    name: 'clientRequestSummarizerFlow',
    inputSchema: ClientRequestSummarizerInputSchema,
    outputSchema: ClientRequestSummarizerOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
