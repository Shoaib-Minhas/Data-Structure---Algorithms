import axios from 'axios';
import type { ChatRequest, ImageAnalysisRequest, ApiResponse } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  async sendMessage(data: ChatRequest): Promise<ApiResponse> {
    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.error || 'Failed to send message');
      }
      throw error;
    }
  },

  async analyzeImage(data: ImageAnalysisRequest): Promise<ApiResponse> {
    try {
      const formData = new FormData();
      formData.append('image', data.image);
      formData.append('animalType', data.animalType);
      if (data.additionalInfo) {
        formData.append('additionalInfo', data.additionalInfo);
      }

      const response = await axios.post(`${API_BASE_URL}/analyze-image`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.error || 'Failed to analyze image');
      }
      throw error;
    }
  },

  async checkHealth(): Promise<{ status: string; message: string }> {
    try {
      const response = await axios.get(`${API_BASE_URL}/health`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to connect to server');
    }
  }
};
