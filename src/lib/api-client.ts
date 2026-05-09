/**
 * Enhanced API client with error handling and logging
 */

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  timestamp: number;
}

interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
  statusCode?: number;
}

class ApiClient {
  private baseUrl: string;
  private headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  /**
   * Set authorization token
   */
  setAuthToken(token: string): void {
    this.headers["Authorization"] = `Bearer ${token}`;
  }

  /**
   * Remove authorization token
   */
  clearAuthToken(): void {
    delete this.headers["Authorization"];
  }

  /**
   * Add custom header
   */
  addHeader(key: string, value: string): void {
    this.headers[key] = value;
  }

  /**
   * Generic request method with error handling
   */
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const timestamp = Date.now();

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.headers,
          ...(options?.headers as Record<string, string>),
        },
      });

      if (!response.ok) {
        const errorData = await this.handleErrorResponse(response);
        return {
          success: false,
          error: {
            code: `HTTP_${response.status}`,
            message: errorData.message || `HTTP Error: ${response.status}`,
            statusCode: response.status,
            details: errorData.details,
          },
          timestamp,
        };
      }

      const data = await response.json() as T;
      return {
        success: true,
        data,
        timestamp,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      return {
        success: false,
        error: {
          code: "NETWORK_ERROR",
          message: errorMessage,
          details: {
            url,
            method: options?.method || "GET",
          },
        },
        timestamp,
      };
    }
  }

  /**
   * Handle error responses
   */
  private async handleErrorResponse(response: Response): Promise<{ message: string; details?: any }> {
    try {
      const data = await response.json();
      return {
        message: data.message || response.statusText,
        details: data,
      };
    } catch {
      return {
        message: response.statusText,
      };
    }
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "GET",
    });
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data: Record<string, any>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data: Record<string, any>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(endpoint: string, data: Record<string, any>): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: "DELETE",
    });
  }

  /**
   * Batch requests with Promise.all
   */
  async batch<T>(requests: Promise<ApiResponse<any>>[]): Promise<ApiResponse<T[]>> {
    const timestamp = Date.now();
    try {
      const results = await Promise.all(requests);
      const failed = results.filter(r => !r.success);

      if (failed.length > 0) {
        return {
          success: false,
          error: {
            code: "BATCH_ERROR",
            message: `${failed.length} of ${results.length} requests failed`,
            details: { failed },
          },
          timestamp,
        };
      }

      return {
        success: true,
        data: results.map(r => r.data),
        timestamp,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: "BATCH_FAILED",
          message: "Batch request failed",
        },
        timestamp,
      };
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient(process.env.NEXT_PUBLIC_API_BASE_URL || "");

export type { ApiResponse, ApiError };
