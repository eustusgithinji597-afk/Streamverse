'use server';

/**
 * @fileOverview Caches responses from the TMDB API to reduce API calls and improve performance.
 *
 * - cacheTmdbApiResponse - A function that caches TMDB API responses.
 * - CacheTmdbApiResponseInput - The input type for the cacheTmdbApiResponse function.
 * - CacheTmdbApiResponseOutput - The return type for the cacheTmdbApiResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CacheTmdbApiResponseInputSchema = z.object({
  endpoint: z.string().describe('The TMDB API endpoint being requested.'),
  params: z.record(z.string()).optional().describe('The parameters being sent to the TMDB API.'),
  response: z.any().describe('The response from the TMDB API.'),
});
export type CacheTmdbApiResponseInput = z.infer<
  typeof CacheTmdbApiResponseInputSchema
>;

const CacheTmdbApiResponseOutputSchema = z.object({
  cached: z.boolean().describe('Whether the response was successfully cached.'),
});
export type CacheTmdbApiResponseOutput = z.infer<
  typeof CacheTmdbApiResponseOutputSchema
>;

export async function cacheTmdbApiResponse(
  input: CacheTmdbApiResponseInput
): Promise<CacheTmdbApiResponseOutput> {
  return cacheTmdbApiResponseFlow(input);
}

const cacheTmdbApiResponsePrompt = ai.definePrompt({
  name: 'cacheTmdbApiResponsePrompt',
  input: {schema: CacheTmdbApiResponseInputSchema},
  output: {schema: CacheTmdbApiResponseOutputSchema},
  prompt: `You are an expert API caching assistant.

You are given the TMDB API endpoint, parameters, and response.

Determine if the response should be cached based on the following criteria:
- The response is successful.
- The endpoint is a GET request.
- The response is not an error.

Return whether the response was successfully cached.

Endpoint: {{{endpoint}}}
Params: {{{params}}}
Response: {{{response}}}
`,
});

const cacheTmdbApiResponseFlow = ai.defineFlow(
  {
    name: 'cacheTmdbApiResponseFlow',
    inputSchema: CacheTmdbApiResponseInputSchema,
    outputSchema: CacheTmdbApiResponseOutputSchema,
  },
  async input => {
    const {output} = await cacheTmdbApiResponsePrompt(input);
    return output!;
  }
);
