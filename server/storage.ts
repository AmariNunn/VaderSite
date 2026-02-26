import { type ContactFormData } from "@shared/schema";

export interface IStorage {
  saveContactMessage(data: ContactFormData): Promise<void>;
}

export class MemStorage implements IStorage {
  private messages: ContactFormData[];

  constructor() {
    this.messages = [];
  }

  async saveContactMessage(data: ContactFormData): Promise<void> {
    this.messages.push(data);
  }
}

export const storage = new MemStorage();