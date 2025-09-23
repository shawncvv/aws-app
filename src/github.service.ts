import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface GitHubUser {
  id: number;
  login: string;
  name: string;
  email: string;
  avatar_url: string;
  html_url: string;
  company?: string;
  bio?: string;
  location?: string;
  public_repos: number;
  followers: number;
  following: number;
}

@Injectable()
export class GitHubService {
  constructor(private configService: ConfigService) {}
  async getUserInfo(): Promise<GitHubUser> {
    console.log('🔍 [GitHub Service] getUserInfo() called');

    const token = this.configService.get<string>('GITHUB_TOKEN');

    if (!token) {
      throw new Error('GitHub token is not defined');
    }

    try {
      const response = await fetch('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github.v3+json',
          'User-Agent': 'Nest-App/1.0',
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ [GitHub Service] API error:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText,
        });
        throw new Error(
          `GitHub API error: ${response.status} ${response.statusText}`,
        );
      }

      const userData = (await response.json()) as GitHubUser;
      return userData;
    } catch (error) {
      console.error('❌ [GitHub Service] Fetch error:', error);
      throw error;
    }
  }
}
