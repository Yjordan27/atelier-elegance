'use server';
/**
 * @fileOverview A Genkit flow to assist administrators in generating detailed descriptions and relevant tags for public catalog items.
 *
 * - adminCatalogContentGenerator - A function that handles the content generation process.
 * - AdminCatalogContentGeneratorInput - The input type for the adminCatalogContentGenerator function.
 * - AdminCatalogContentGeneratorOutput - The return type for the adminCatalogContentGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminCatalogContentGeneratorInputSchema = z.object({
  garmentType: z.enum([
    'Vestidos',
    'Uniformes',
    'Bordados',
    'Arreglos',
    'Ropa infantil',
    'Trajes típicos',
    'Ropa casual',
    'Ropa empresarial',
    'Otro'
  ]).describe('The type of garment or service for the catalog item.'),
  basicDescription: z.string().describe('A brief, basic description of the catalog item provided by the administrator.'),
  additionalInfo: z.string().optional().describe('Any additional information or keywords to consider for the description and tags.'),
});
export type AdminCatalogContentGeneratorInput = z.infer<typeof AdminCatalogContentGeneratorInputSchema>;

const AdminCatalogContentGeneratorOutputSchema = z.object({
  detailedDescription: z.string().describe('A detailed and engaging description suitable for a public catalog, highlighting key features, materials, and potential uses.'),
  tags: z.array(z.string()).describe('A list of relevant keywords or tags for categorization and searchability (e.g., "elegante", "verano", "algodón", "personalizado").'),
});
export type AdminCatalogContentGeneratorOutput = z.infer<typeof AdminCatalogContentGeneratorOutputSchema>;

export async function adminCatalogContentGenerator(input: AdminCatalogContentGeneratorInput): Promise<AdminCatalogContentGeneratorOutput> {
  return adminCatalogContentGeneratorFlow(input);
}

const generateCatalogContentPrompt = ai.definePrompt({
  name: 'generateCatalogContentPrompt',
  input: { schema: AdminCatalogContentGeneratorInputSchema },
  output: { schema: AdminCatalogContentGeneratorOutputSchema },
  prompt: `You are an expert copywriter for a custom tailoring and garment manufacturing business. Your task is to generate a detailed and engaging description and a list of relevant tags for a public catalog item.\n\nBased on the provided garment type and basic information, create compelling content that showcases the item's appeal and quality.\n\nGarment Type: {{{garmentType}}}\nBasic Information: {{{basicDescription}}}\n{{#if additionalInfo}}Additional Details: {{{additionalInfo}}}{{/if}}\n\nPlease generate a detailed description and a list of relevant tags in JSON format according to the output schema.`,
});

const adminCatalogContentGeneratorFlow = ai.defineFlow(
  {
    name: 'adminCatalogContentGeneratorFlow',
    inputSchema: AdminCatalogContentGeneratorInputSchema,
    outputSchema: AdminCatalogContentGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await generateCatalogContentPrompt(input);
    if (!output) {
      throw new Error('Failed to generate catalog content: output is null or undefined.');
    }
    return output;
  }
);
