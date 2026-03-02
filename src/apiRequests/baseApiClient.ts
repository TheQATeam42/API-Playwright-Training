import { APIRequestContext, APIResponse } from "@playwright/test";

/**
 * Options for configuring API requests.
 * Allows customization of headers, query parameters, request body data, and timeout.
 */
export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number>;
  data?: unknown;
  timeout?: number;
}

// TODO: Extend this class to a new class that handles system's requests
// TODO: Read this to understand what to do

/**
 * BaseApiClient provides a wrapper around Playwright's APIRequestContext
 * to simplify HTTP API requests with consistent configuration.
 *
 * This class handles common tasks like:
 * - Building full URLs from base URL and paths
 * - Managing default headers with customization support
 * - Setting default timeouts for all requests
 * - Providing convenient methods for all HTTP verbs (GET, POST, PUT, PATCH, DELETE)
 */
export class BaseApiClient {
  protected readonly baseURL: string;
  protected readonly defaultHeaders: Record<string, string>;

  /**
   * Initializes a new BaseApiClient instance.
   *
   * @param request - The Playwright APIRequestContext used for making HTTP requests
   * @param baseURL - The base URL for all API requests (e.g., "https://api.example.com")
   * @param defaultHeaders - Optional custom headers to merge with default headers.
   *                        Default headers always include "Content-Type" and "Accept" set to "application/json"
   */
  constructor(
    protected readonly request: APIRequestContext,
    baseURL: string,
    defaultHeaders: Record<string, string> = {},
  ) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...defaultHeaders,
    };
  }

  /**
   * Merges default headers with request-specific headers.
   * Request-specific headers take precedence over default headers.
   *
   * @param extra - Optional additional headers to merge with default headers
   * @returns A combined headers object with default and extra headers
   */
  private buildHeaders(extra?: Record<string, string>) {
    return { ...this.defaultHeaders, ...extra };
  }

  /**
   * Sends a GET request to the specified path.
   *
   * @param path - The API endpoint path (appended to baseURL)
   * @param options - Optional request configuration including headers, query parameters, and timeout
   * @returns A promise that resolves to an APIResponse
   */
  async get(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}${path}`, {
      headers: this.buildHeaders(options.headers),
      params: options.params,
      timeout: options.timeout ?? 10_000,
    });
  }

  /**
   * Sends a POST request to the specified path.
   *
   * @param path - The API endpoint path (appended to baseURL)
   * @param options - Optional request configuration including headers, request body data, and timeout
   * @returns A promise that resolves to an APIResponse
   */
  async post(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.post(`${this.baseURL}${path}`, {
      headers: this.buildHeaders(options.headers),
      data: options.data,
      timeout: options.timeout ?? 10_000,
    });
  }

  /**
   * Sends a PUT request to the specified path.
   *
   * @param path - The API endpoint path (appended to baseURL)
   * @param options - Optional request configuration including headers, request body data, and timeout
   * @returns A promise that resolves to an APIResponse
   */
  async put(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.request.put(`${this.baseURL}${path}`, {
      headers: this.buildHeaders(options.headers),
      data: options.data,
      timeout: options.timeout ?? 10_000,
    });
  }

  /**
   * Sends a PATCH request to the specified path.
   *
   * @param path - The API endpoint path (appended to baseURL)
   * @param options - Optional request configuration including headers, request body data, and timeout
   * @returns A promise that resolves to an APIResponse
   */
  async patch(
    path: string,
    options: RequestOptions = {},
  ): Promise<APIResponse> {
    return this.request.patch(`${this.baseURL}${path}`, {
      headers: this.buildHeaders(options.headers),
      data: options.data,
      timeout: options.timeout ?? 10_000,
    });
  }

  /**
   * Sends a DELETE request to the specified path.
   *
   * @param path - The API endpoint path (appended to baseURL)
   * @param options - Optional request configuration including headers and timeout
   * @returns A promise that resolves to an APIResponse
   */
  async delete(
    path: string,
    options: RequestOptions = {},
  ): Promise<APIResponse> {
    return this.request.delete(`${this.baseURL}${path}`, {
      headers: this.buildHeaders(options.headers),
      timeout: options.timeout ?? 10_000,
    });
  }
}
