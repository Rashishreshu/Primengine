import React from 'react';

export interface User {
  name: string;
  phoneNumber: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum Section {
  ENGLISH = 'english',
  PYTHON = 'python',
  MACHINE_LEARNING = 'machine_learning',
  DEEP_LEARNING = 'deep_learning',
  EDITING = 'editing',
  AI_ASSISTANT = 'ai_assistant',
}

export interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
  level: string;
  icon?: React.ReactNode;
}