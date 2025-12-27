export class FetchHttpClient {
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  private readonly baseUrl;

  private async request<T>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    url?: string,
    options?: RequestInit,
  ): Promise<T | null> {
    try {
      const fullUrl = url ? this.baseUrl.concat(url) : this.baseUrl;
      const response = await fetch(fullUrl, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
        body: options?.body ? JSON.stringify(options.body) : undefined,
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status} - ${response.body}`);
      }

      return response.json() as Promise<T>;
    } catch (error) {
      console.error(JSON.stringify(error));
      return null;
    }
  }

  get<T>(url?: string, options?: RequestInit) {
    return this.request<T>("GET", url, options);
  }

  post<T>(url?: string, options?: RequestInit) {
    return this.request<T>("POST", url, options);
  }

  put<T>(url?: string, options?: RequestInit) {
    return this.request<T>("PUT", url, options);
  }

  delete<T>(url?: string, options?: RequestInit) {
    return this.request<T>("DELETE", url, options);
  }
}
