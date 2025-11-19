export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isDemo?: boolean;
}

export interface ChatRequest {
  message: string;
  animalType: string;
}

export interface ImageAnalysisRequest {
  image: File;
  animalType: string;
  additionalInfo?: string;
}

export interface ApiResponse {
  response: string;
  isDemo?: boolean;
  error?: string;
}
