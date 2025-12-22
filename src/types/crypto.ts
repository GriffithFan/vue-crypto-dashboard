// Crypto Types
export interface Coin {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
  price_change_percentage_7d?: number
  sparkline_in_7d?: { price: number[] }
  high_24h: number
  low_24h: number
  total_volume: number
  circulating_supply: number
  max_supply: number | null
}

export interface CoinDetail extends Coin {
  description: { en: string }
  links: {
    homepage: string[]
    blockchain_site: string[]
  }
  market_data: MarketData
}

export interface MarketData {
  current_price: { usd: number }
  market_cap: { usd: number }
  total_volume: { usd: number }
  high_24h: { usd: number }
  low_24h: { usd: number }
  price_change_percentage_24h: number
  price_change_percentage_7d: number
  price_change_percentage_30d: number
}

export interface PriceAlert {
  id: string
  coinId: string
  targetPrice: number
  condition: 'above' | 'below'
  active: boolean
  createdAt: Date
}

export interface WatchlistItem {
  coinId: string
  addedAt: Date
}
