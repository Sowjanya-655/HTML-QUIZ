'use server';

/**
 * @fileOverview Prevents cheating by detecting tab switching during an exam.
 *
 * - detectTabSwitching - A function to detect tab switching and trigger auto-submission after a threshold.
 * - DetectTabSwitchingInput - The input type for the detectTabSwitching function.
 * - DetectTabSwitchingOutput - The return type for the detectTabSwitching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectTabSwitchingInputSchema = z.object({
  tabSwitchCount: z
    .number()
    .describe('The number of times the student has switched tabs.'),
  threshold: z
    .number()
    .describe(
      'The maximum number of allowed tab switches before auto-submission.'
    ),
});
export type DetectTabSwitchingInput = z.infer<typeof DetectTabSwitchingInputSchema>;

const DetectTabSwitchingOutputSchema = z.object({
  shouldAutoSubmit: z
    .boolean()
    .describe(
      'Whether the exam should be auto-submitted based on tab switch count.'
    ),
  message: z.string().describe('A message indicating the action taken.'),
});
export type DetectTabSwitchingOutput = z.infer<typeof DetectTabSwitchingOutputSchema>;

export async function detectTabSwitching(
  input: DetectTabSwitchingInput
): Promise<DetectTabSwitchingOutput> {
  return detectTabSwitchingFlow(input);
}

const detectTabSwitchingFlow = ai.defineFlow(
  {
    name: 'detectTabSwitchingFlow',
    inputSchema: DetectTabSwitchingInputSchema,
    outputSchema: DetectTabSwitchingOutputSchema,
  },
  async input => {
    const {tabSwitchCount, threshold} = input;

    if (tabSwitchCount > threshold) {
      return {
        shouldAutoSubmit: true,
        message:
          'The exam is being auto-submitted due to excessive tab switching.',
      };
    } else {
      return {
        shouldAutoSubmit: false,
        message: 'Tab switching is within acceptable limits.',
      };
    }
  }
);
