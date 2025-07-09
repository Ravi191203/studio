'use server';

/**
 * @fileOverview Code improvement suggestion AI agent.
 *
 * - suggestCodeImprovements - A function that handles the code improvement process.
 * - SuggestCodeImprovementsInput - The input type for the suggestCodeImprovements function.
 * - SuggestCodeImprovementsOutput - The return type for the suggestCodeImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCodeImprovementsInputSchema = z.object({
  codeSnippet: z
    .string()
    .describe('The code snippet to be improved.'),
  programmingLanguage: z.string().describe('The programming language of the code snippet.'),
});
export type SuggestCodeImprovementsInput = z.infer<typeof SuggestCodeImprovementsInputSchema>;

const SuggestCodeImprovementsOutputSchema = z.object({
  improvedCode: z.string().describe('The improved code snippet.'),
  suggestions: z.array(z.string()).describe('The suggestions for improvements.'),
});
export type SuggestCodeImprovementsOutput = z.infer<typeof SuggestCodeImprovementsOutputSchema>;

export async function suggestCodeImprovements(input: SuggestCodeImprovementsInput): Promise<SuggestCodeImprovementsOutput> {
  return suggestCodeImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCodeImprovementsPrompt',
  input: {schema: SuggestCodeImprovementsInputSchema},
  output: {schema: SuggestCodeImprovementsOutputSchema},
  prompt: `You are an expert software engineer specializing in code improvements.

You will use this information to suggest improvements to the code snippet.

Programming Language: {{{programmingLanguage}}}
Code Snippet:
\`\`\`{{{programmingLanguage}}}
{{{codeSnippet}}}
\`\`\`

Please provide the improved code snippet and a list of suggestions for improvements.
`,
});

const suggestCodeImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestCodeImprovementsFlow',
    inputSchema: SuggestCodeImprovementsInputSchema,
    outputSchema: SuggestCodeImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
