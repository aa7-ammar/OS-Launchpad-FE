// API configuration and helpers
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new ApiError(response.status, await response.text());
  }

  return response.json();
}

// Auth API
// Auth API - Updated for direct provider redirect
// Auth API - Using custom direct endpoints
// src/lib/api.ts
export const authApi = {
  signInGitHub: () => {
    // Use direct GitHub endpoint (no NextAuth provider selection)
    window.location.href = 'http://localhost:3000/api/login/github';
  },
  
  signInGitLab: () => {
    // Use direct GitLab endpoint (no NextAuth provider selection)
    window.location.href = 'http://localhost:3000/api/login/gitlab';
  },
  
  signOut: async () => {
    try {
      // Call backend signout to clear server-side session
      await fetch('http://localhost:3000/api/auth/signout', {
        method: 'GET',
        credentials: 'include', // Important for cookies
      });
    } catch (error) {
      console.error('Backend signout error:', error);
    }
    
    // Clear frontend storage
    localStorage.clear();
    sessionStorage.clear();
    
    // Clear any React Query cache
    if (window.location.pathname !== '/') {
      // Force reload to clear all state and redirect to login
      window.location.href = '/';
    }
  },
  
  getSession: () => fetchWithAuth(`${API_BASE_URL}/auth/session`),
};








export const issuesApi = {
  getIssues: (params?: { page?: number; labels?: string; language?: string; difficulty?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.labels) queryParams.append('labels', params.labels);
    if (params?.language) queryParams.append('language', params.language);
    if (params?.difficulty) queryParams.append('difficulty', params.difficulty);
    
    return fetchWithAuth(`${API_BASE_URL}/issues?${queryParams}`);
  },
  getIssue: (id: string) => fetchWithAuth(`${API_BASE_URL}/issues/${id}`),
};

export const profileApi = {
  getProfile: () => fetchWithAuth(`${API_BASE_URL}/profile`),
  updateProfile: (data: any) => 
    fetchWithAuth(`${API_BASE_URL}/profile`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

export const badgesApi = {
  getBadges: () => fetchWithAuth(`${API_BASE_URL}/badges`),
  getLeaderboard: () => fetchWithAuth(`${API_BASE_URL}/badges/leaderboard`),
};

export const contributionsApi = {
  getContributions: () => fetchWithAuth(`${API_BASE_URL}/contributions`),
};

export const goalsApi = {
  getGoals: () => fetchWithAuth(`${API_BASE_URL}/goals`),
  createGoal: (data: any) => 
    fetchWithAuth(`${API_BASE_URL}/goals`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateGoal: (id: string, data: any) => 
    fetchWithAuth(`${API_BASE_URL}/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteGoal: (id: string) => 
    fetchWithAuth(`${API_BASE_URL}/goals/${id}`, {
      method: 'DELETE',
    }),
};
