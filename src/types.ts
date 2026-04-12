// ---------------------------------------------------------------------------
// Actor
// ---------------------------------------------------------------------------

export interface Actor {
  id: string
  name: string
  username: string
  title: string
  description: string
  categories: string[]
  pictureUrl: string | null
  userFullName: string | null
  userPictureUrl: string | null
  actorReviewCount: number
  actorReviewRating: number
  badge: string | null
  bookmarkCount: number
  currentPricingInfo: Record<string, unknown> | null
  stats: Record<string, unknown> | null
  notice: string | null
  isWhiteListedForAgenticPayments: boolean
  actorScore: number | null
  scoreBreakdown: Record<string, unknown> | null
  scoreCalculatedAt: string | null
  scrapedAt: string | null
  firstSeenAt: string | null
  updatedAt: string | null
}

export interface ActorDetail {
  actor: Actor
  history: Record<string, unknown>[]
  trends: Record<string, unknown> | null
  snapshotCount: number
  developerProfile: Record<string, unknown> | null
}

// ---------------------------------------------------------------------------
// Request types
// ---------------------------------------------------------------------------

export interface ListActorsOptions {
  /** Page number (1-based). */
  page?: number
  /** Results per page. */
  limit?: number
  /** Search query. */
  search?: string
  /** Filter by developer username. */
  developer?: string
  /** Return all actors (no pagination). */
  all?: boolean
}

export interface TrendsOptions {
  /** Time period: '7d', '14d', '30d'. Default: '7d'. */
  period?: '7d' | '14d' | '30d'
}

// ---------------------------------------------------------------------------
// Response types
// ---------------------------------------------------------------------------

export interface ActorListResponse {
  success: boolean
  data: Actor[]
  count: number
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface ActorDetailResponse {
  success: boolean
  data: ActorDetail
}

export interface StatsResponse {
  success: boolean
  data: {
    overview: Record<string, unknown>
    categories: Record<string, unknown>
    pricingModels: Record<string, unknown>
    ratings: Record<string, unknown>
    topByBookmarks: Actor[]
    recentlyAdded: Actor[]
    snapshotHistory: Record<string, unknown>[]
  }
}

export interface TrendsResponse {
  period: string
  generatedAt: string
  hasHistoricalData: boolean
  topMovers: Record<string, unknown>[]
  risingStars: Record<string, unknown>[]
  priceChanges: Record<string, unknown>[]
  reliabilityAlerts: Record<string, unknown>[]
  categoryTrends: Record<string, unknown>[]
}

// ---------------------------------------------------------------------------
// Error
// ---------------------------------------------------------------------------

export interface ApiErrorBody {
  error: string
  message?: string
}

// ---------------------------------------------------------------------------
// Client options
// ---------------------------------------------------------------------------

export interface ApifyIntelOptions {
  /** Override the base URL (default: `https://apifyintel.com`). */
  baseUrl?: string
  /** Override the global `fetch` implementation. */
  fetch?: typeof globalThis.fetch
}
