// AI service - handles OpenAI API integration for sentiment analysis

import OpenAI from 'openai';
import config from '../config';
import { AISentiment, MovieData } from '../types';

class AIService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: config.openaiApiKey,
    });
  }

  /**
   * Generate AI-powered sentiment analysis for a movie
   */
  async analyzeSentiment(movieData: MovieData): Promise<AISentiment> {
    try {
      const prompt = this.buildPrompt(movieData);

      const completion = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a movie sentiment analyzer. Analyze the movie and provide a sentiment summary with classification. Return ONLY valid JSON with no markdown formatting.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 200,
        response_format: { type: 'json_object' }, // Ensure JSON response
      });

      const content = completion.choices[0]?.message?.content;
      
      if (!content) {
        throw new Error('No response from AI');
      }

      // Parse AI response
      const parsed = JSON.parse(content);
      
      // Validate response structure
      if (!parsed.summary || !parsed.classification) {
        throw new Error('Invalid AI response structure');
      }

      // Validate classification value
      const validClassifications = ['positive', 'mixed', 'negative'];
      if (!validClassifications.includes(parsed.classification)) {
        throw new Error('Invalid sentiment classification');
      }

      return {
        summary: parsed.summary,
        classification: parsed.classification as 'positive' | 'mixed' | 'negative',
      };
    } catch (error) {
      console.error('AI Service Error:', error);

      // Return fallback sentiment based on rating
      return this.getFallbackSentiment(movieData);
    }
  }

  /**
   * Build prompt for AI sentiment analysis
   */
  private buildPrompt(movieData: MovieData): string {
    return `Analyze this movie and provide audience sentiment:

Title: ${movieData.title}
Year: ${movieData.year}
IMDb Rating: ${movieData.rating}
Plot: ${movieData.plot}
Cast: ${movieData.cast.join(', ')}

Provide a JSON response with:
1. "summary": A 2-3 sentence summary of likely audience sentiment
2. "classification": Either "positive", "mixed", or "negative"

Example format:
{
  "summary": "Audiences generally love this film for its innovative storytelling and stunning visuals. The strong performances and emotional depth resonate well with viewers.",
  "classification": "positive"
}`;
  }

  /**
   * Fallback sentiment based on IMDb rating when AI fails
   */
  private getFallbackSentiment(movieData: MovieData): AISentiment {
    const rating = parseFloat(movieData.rating);

    if (isNaN(rating)) {
      return {
        summary: 'Unable to generate AI sentiment analysis at this time. Rating information is not available.',
        classification: 'mixed',
      };
    }

    if (rating >= 7.5) {
      return {
        summary: `With an IMDb rating of ${rating}, audiences generally respond very positively to this film, praising its quality and entertainment value.`,
        classification: 'positive',
      };
    } else if (rating >= 6.0) {
      return {
        summary: `With an IMDb rating of ${rating}, audience opinions are mixed, with some viewers enjoying the film while others find it underwhelming.`,
        classification: 'mixed',
      };
    } else {
      return {
        summary: `With an IMDb rating of ${rating}, audience reception has been largely negative, with many viewers expressing disappointment.`,
        classification: 'negative',
      };
    }
  }
}

export default new AIService();
