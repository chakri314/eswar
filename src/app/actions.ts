'use server';

import { getMotivationalMessage, type MotivationalMessageInput } from '@/ai/flows/motivational-message';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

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

export async function getGlobalHighScore(): Promise<number> {
  try {
    const highScoreDoc = await getDoc(doc(db, 'scores', 'globalHighScore'));
    if (highScoreDoc.exists()) {
      return highScoreDoc.data().score || 0;
    }
    return 0;
  } catch (error) {
    console.error("Error getting global high score: ", error);
    return 0;
  }
}

export async function setGlobalHighScore(score: number): Promise<void> {
  try {
    await setDoc(doc(db, 'scores', 'globalHighScore'), {
      score: score,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error setting global high score: ", error);
  }
}
