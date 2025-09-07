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

// A simple authorization check. In a real app, this would be more robust.
function isAuthorized(): boolean {
    // For now, we'll just return true, but this is where you'd put
    // real auth logic, e.g., checking for an admin role from a session.
    return true; 
}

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

// Schema for the text-only generation part
const ProductTextDetailsSchema = z.object({
    name: z.string().describe('A catchy and descriptive name for the product.'),
    description: z.string().describe('A compelling and detailed sales description for the product.'),
    category: z.string().describe('A suitable e-commerce category for the product (e.g., "Home Decor", "Electronics").'),
});

// The main exported function that clients will call
export async function generateProductDetails(input: ProductGeneratorInput): Promise<ProductGeneratorOutput> {
  if (!isAuthorized()) {
      throw new Error("Unauthorized: You don't have permission to perform this action.");
  }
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
    // Run text and image generation in parallel
    const [textPromise, imagePromise] = await Promise.allSettled([
      // Text generation call
      ai.generate({
        model: 'googleai/gemini-2.5-flash',
        prompt: [
          { media: { url: input.photoDataUri } },
          {
            text: `You are an expert e-commerce merchandiser.
            Analyze the product in this image and generate the following:
            1. A catchy and descriptive product name.
            2. A compelling sales description.
            3. A suitable e-commerce category.`,
          },
        ],
        output: {
            schema: ProductTextDetailsSchema,
        }
      }),
      // Image generation call (background removal)
      ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: [
          { media: { url: input.photoDataUri } },
          { text: 'Generate a new version of the image with a completely transparent background.' },
        ],
        config: {
          responseModalities: ['IMAGE'],
        },
      }),
    ]);

    // Handle results
    if (textPromise.status === 'rejected') {
      console.error('Text generation failed:', textPromise.reason);
      throw new Error('Failed to generate product text details.');
    }
    if (imagePromise.status === 'rejected') {
        console.error('Image generation failed:', imagePromise.reason);
        throw new Error('Failed to remove product image background.');
    }

    const textResult = textPromise.value;
    const imageResult = imagePromise.value;
    
    if (!textResult.output) {
      throw new Error('Could not extract product details from text response.');
    }
     if (!imageResult.media || !imageResult.media.url) {
        throw new Error('Could not extract background-removed image from response.');
    }
    
    const { name, description, category } = textResult.output;
    const imageDataUri = imageResult.media.url;

    return {
      name,
      description,
      category,
      imageDataUri,
    };
  }
);
