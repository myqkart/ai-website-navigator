export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  sections?: string[];
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  website_content: string;
}

export interface ChatResponse {
  response: string;
  sections: string[];
}

export interface WebsiteSection {
  id: string;
  title: string;
  content: string;
}
