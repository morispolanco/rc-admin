export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizData {
    questions: QuizQuestion[];
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}
