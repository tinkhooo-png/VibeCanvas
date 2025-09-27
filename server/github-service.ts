import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
// Always call this function again to get a fresh client.
export async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

export interface CreateRepoParams {
  name: string;
  description: string;
  isPrivate?: boolean;
}

export interface FileContent {
  path: string;
  content: string;
  encoding?: 'utf-8' | 'base64';
}

export class GitHubService {
  static async createRepository(params: CreateRepoParams): Promise<{ url: string; clone_url: string; html_url: string }> {
    const octokit = await getUncachableGitHubClient();
    
    const response = await octokit.rest.repos.createForAuthenticatedUser({
      name: params.name,
      description: params.description,
      private: params.isPrivate || false,
      auto_init: true,
      gitignore_template: 'Node'
    });

    return {
      url: response.data.url,
      clone_url: response.data.clone_url,
      html_url: response.data.html_url
    };
  }

  static async uploadFiles(repoOwner: string, repoName: string, files: FileContent[]): Promise<void> {
    const octokit = await getUncachableGitHubClient();

    // Upload files one by one
    for (const file of files) {
      await octokit.rest.repos.createOrUpdateFileContents({
        owner: repoOwner,
        repo: repoName,
        path: file.path,
        message: `Add ${file.path}`,
        content: Buffer.from(file.content, file.encoding || 'utf-8').toString('base64'),
      });
    }
  }

  static async enableGitHubPages(repoOwner: string, repoName: string): Promise<{ url: string }> {
    const octokit = await getUncachableGitHubClient();

    try {
      const response = await octokit.rest.repos.createPagesSite({
        owner: repoOwner,
        repo: repoName,
        source: {
          branch: 'main',
          path: '/'
        }
      });

      return { url: response.data.html_url || '' };
    } catch (error: any) {
      // If pages already exist, get the existing pages info
      if (error.status === 409) {
        const response = await octokit.rest.repos.getPages({
          owner: repoOwner,
          repo: repoName
        });
        return { url: response.data.html_url || '' };
      }
      throw error;
    }
  }

  static async getCurrentUser(): Promise<{ login: string; name: string; avatar_url: string }> {
    const octokit = await getUncachableGitHubClient();
    const response = await octokit.rest.users.getAuthenticated();
    
    return {
      login: response.data.login,
      name: response.data.name || response.data.login,
      avatar_url: response.data.avatar_url
    };
  }
}