import { ApifyIntelError } from './errors'
import type {
  ActorDetailResponse,
  ActorListResponse,
  ApifyIntelOptions,
  ListActorsOptions,
  StatsResponse,
  TrendsOptions,
  TrendsResponse,
} from './types'

const DEFAULT_BASE_URL = 'https://apifyintel.com'

/**
 * ApifyIntel API client.
 *
 * Provides read-only access to the ApifyIntel actor database — discover,
 * search, and analyze 3,000+ Apify actors with historical data.
 *
 * @example
 * ```ts
 * const ai = new ApifyIntel()
 * const { data } = await ai.listActors({ search: 'instagram', limit: 10 })
 * ```
 *
 * @see https://apifyintel.com — Apify actor analytics and market intelligence
 */
export class ApifyIntel {
  private readonly baseUrl: string
  private readonly _fetch: typeof globalThis.fetch

  constructor(options?: ApifyIntelOptions) {
    this.baseUrl = (options?.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '')
    this._fetch = options?.fetch ?? globalThis.fetch
  }

  // -------------------------------------------------------------------------
  // Internal helpers
  // -------------------------------------------------------------------------

  private async request<T>(path: string): Promise<T> {
    const url = `${this.baseUrl}/api/${path}`

    const res = await this._fetch(url, {
      headers: { 'Content-Type': 'application/json' },
    })

    const json = await res.json()

    if (!res.ok) {
      throw new ApifyIntelError(
        json as { error: string; message?: string },
        res.status,
      )
    }

    return json as T
  }

  // -------------------------------------------------------------------------
  // Public methods
  // -------------------------------------------------------------------------

  /**
   * List actors with optional search, pagination, and filtering.
   *
   * @see https://apifyintel.com — Browse actors
   */
  async listActors(options?: ListActorsOptions): Promise<ActorListResponse> {
    const params = new URLSearchParams()
    if (options?.page) params.set('page', String(options.page))
    if (options?.limit) params.set('limit', String(options.limit))
    if (options?.search) params.set('search', options.search)
    if (options?.developer) params.set('developer', options.developer)
    if (options?.all) params.set('all', 'true')
    const qs = params.toString()
    return this.request(`actors${qs ? `?${qs}` : ''}`)
  }

  /**
   * Get detailed information about a single actor, including 30-day history.
   *
   * @see https://apifyintel.com — Actor detail page
   */
  async getActor(id: string): Promise<ActorDetailResponse> {
    return this.request(`actors/${encodeURIComponent(id)}`)
  }

  /**
   * Get aggregated statistics across all actors — categories, pricing
   * models, ratings, top performers, and more.
   *
   * @see https://apifyintel.com — Dashboard
   */
  async getStats(): Promise<StatsResponse> {
    return this.request('actors/stats')
  }

  /**
   * Get market movers, rising stars, price changes, and category trends.
   *
   * @see https://apifyintel.com — Trends page
   */
  async getTrends(options?: TrendsOptions): Promise<TrendsResponse> {
    const params = new URLSearchParams()
    if (options?.period) params.set('period', options.period)
    const qs = params.toString()
    return this.request(`trends${qs ? `?${qs}` : ''}`)
  }
}
