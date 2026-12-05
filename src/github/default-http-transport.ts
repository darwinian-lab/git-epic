import type { HttpResponse, HttpTransport } from './http-transport.js';

export const defaultHttpTransport: HttpTransport = {
  async get(url, headers): Promise<HttpResponse> {
    const response = await fetch(url, { headers: headers ?? {} });
    return {
      status: response.status,
      headers: new Map<string, string>(response.headers.entries()),
      body: await response.text(),
    };
  },
};
