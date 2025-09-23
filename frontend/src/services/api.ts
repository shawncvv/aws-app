import type { GitHubUser } from '../types/github';
import type { FormEntry, CreateFormEntryRequest } from '../types/form-entry';

export class ApiService {
  static async getGitHubProfile(): Promise<GitHubUser> {
    try {
      const response = await fetch('/api/github/profile');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch GitHub profile:', error);
      throw error;
    }
  }

  // FormEntry相关API
  static async getAllFormEntries(): Promise<FormEntry[]> {
    try {
      const response = await fetch('/api/form-entries');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch form entries:', error);
      throw error;
    }
  }

  static async createFormEntry(formData: CreateFormEntryRequest): Promise<FormEntry> {
    try {
      const response = await fetch('/api/form-entries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to create form entry:', error);
      throw error;
    }
  }

  static async deleteFormEntry(id: number): Promise<FormEntry> {
    try {
      const response = await fetch(`/api/form-entries/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to delete form entry:', error);
      throw error;
    }
  }
}
