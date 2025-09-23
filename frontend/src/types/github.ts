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