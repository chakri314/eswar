'use server';

import { getMotivationalMessage, type MotivationalMessageInput } from '@/ai/flows/motivational-message';

export async function fetchMotivationalMessage(input: MotivationalMessageInput): Promise<string> {
  try {
    const result = await getMotivationalMessage(input);
    return result.message;
  } catch (error) {
    console.error('Error fetching motivational message:', error);
    // Provide a default message based on the situation if the AI call fails
    if (input.situation === 'loading') {
        return 'Get ready to take flight!';
    }
    return 'You can do it, try again!';
  }
}
