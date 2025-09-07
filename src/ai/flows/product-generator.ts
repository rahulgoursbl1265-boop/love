'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating product details from an image.
 *
 * @function generateProductDetails - Generates product name, description, category, and a background-removed image.
 * @typedef {Object} ProductGeneratorInput - The input type for the generateProductDetails function.
 * @typedef {Object} ProductGeneratorOutput - The output type for the generateProductDetails function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input schema: expects a base64 encoded image data URI
const ProductGeneratorInputSchema = z.object({
  photoDataUri: z.string().describe(
    "A photo of a product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
});
export type ProductGeneratorInput = z.infer<typeof ProductGeneratorInputSchema>;

// Output schema: defines the structure of the generated product details
const ProductGeneratorOutputSchema = z.object({
  name: z.string().describe('A catchy and descriptive name for the product.'),
  description: z.string().describe('A compelling and detailed sales description for the product.'),
  category: z.string().describe('A suitable e-commerce category for the product (e.g., "Home Decor", "Electronics").'),
  imageDataUri: z.string().describe(
    "A new version of the product image with the background completely removed, as a data URI."
  ),
});
export type ProductGeneratorOutput = z.infer<typeof ProductGeneratorOutputSchema>;

// The main exported function that clients will call
export async function generateProductDetails(input: ProductGeneratorInput): Promise<ProductGeneratorOutput> {
  return productGeneratorFlow(input);
}

// Define the Genkit flow
const productGeneratorFlow = ai.defineFlow(
  {
    name: 'productGeneratorFlow',
    inputSchema: ProductGeneratorInputSchema,
    outputSchema: ProductGeneratorOutputSchema,
  },
  async (input) => {
    // Call the Gemini model with the image and text prompt
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview', // Use the image-to-image model
      prompt: [
        { media: { url: input.photoDataUri } },
        {
          text: `You are an expert e-commerce merchandiser.
          Analyze the product in this image and generate the following:
          1. A catchy and descriptive product name.
          2. A compelling sales description.
          3. A suitable e-commerce category.
          4. A new version of the image with a completely transparent background.
          
          Provide the name, description, and category as text, and the new image as an image output.`,
        },
      ],
      config: {
        // We expect both text (for details) and an image (for the background removal) in the response
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media || !media.url || !media.text) {
        throw new Error('Failed to generate product details from the image.');
    }

    // Since the model doesn't return structured JSON directly in this mode,
    // we need to parse the text output.
    const textOutput = media.text;
    const lines = textOutput.split('\n').filter(line => line.trim() !== '');
    
    // A simple parser assuming the model follows instructions and returns details line-by-line
    // In a real-world scenario, you might want a more robust parsing strategy.
    const name = lines.find(l => l.match(/^\d\.\s*Name:|Name:/i))?.replace(/^\d\.\s*Name:|Name:/i, '').trim() || 'Generated Product';
    const description = lines.find(l => l.match(/^\d\.\s*Description:|Description:/i))?.replace(/^\d\.\s*Description:|Description:/i, '').trim() || 'Generated Description';
    const category = lines.find(l => l.match(/^\d\.\s*Category:|Category:/i))?.replace(/^\d\.\s*Category:|Category:/i, '').trim() || 'Uncategorized';


    return {
      name,
      description,
      category,
      imageDataUri: media.url,
    };
  }
);
