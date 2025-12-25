import { Injectable } from '@nestjs/common';
import { encodingForModel, getEncoding } from 'js-tiktoken';

export interface Tokenizer {
  count(text: string, model: string): number;
}

@Injectable()
export class TokenizerService implements Tokenizer {
  /**
   * Count tokens in text using js-tiktoken
   * Supports OpenAI models primarily
   */
  count(text: string, model: string): number {
    try {
      const enc = encodingForModel(model as any);
      const tokens = enc.encode(text);
      return tokens.length;
    } catch (error) {
      // Fallback to cl100k_base for unknown models
      const enc = getEncoding('cl100k_base');
      const tokens = enc.encode(text);
      return tokens.length;
    }
  }

  /**
   * Count tokens in a message array (conversation format)
   */
  countMessages(
    messages: Array<{ role: string; content: string }>,
    model: string,
  ): number {
    try {
      const enc = encodingForModel(model as any);
      let tokenCount = 0;

      // Add overhead for message structure (role, separators, etc)
      // OpenAI adds ~4 tokens per message as overhead
      const messageOverhead = messages.length * 4;

      // Count tokens in each message content
      for (const message of messages) {
        const content = message.content || '';
        const tokens = enc.encode(content);
        tokenCount += tokens.length;
      }

      return tokenCount + messageOverhead;
    } catch (error) {
      // Fallback
      const enc = getEncoding('cl100k_base');
      let tokenCount = 0;
      const messageOverhead = messages.length * 4;

      for (const message of messages) {
        const content = message.content || '';
        const tokens = enc.encode(content);
        tokenCount += tokens.length;
      }

      return tokenCount + messageOverhead;
    }
  }
}
