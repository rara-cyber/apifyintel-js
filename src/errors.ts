import type { ApiErrorBody } from './types'

/**
 * Error thrown when the ApifyIntel API returns a non-2xx response.
 */
export class ApifyIntelError extends Error {
  /** HTTP status code. */
  readonly status: number

  constructor(body: ApiErrorBody, status: number) {
    super(body.message || body.error)
    this.name = 'ApifyIntelError'
    this.status = status
  }
}
