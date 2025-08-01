'use server';

import { getMotivationalMessage, type MotivationalMessageInput } from '@/ai/flows/motivational-message';

export async function fetchMotivationalMessage(input: MotivationalMessageInput): Promise<string> {
  try {
    const result = await getMotivationalMessage(input);
    return result.message;
  } catch (error) {
    console.error('Error fetching motivational message:', error);
    if (input.situation === 'loading') {
        return 'Get ready to fly!';
    }
    return 'Try again, you can do it!';
  }
}
