export interface APIEntry {
  API: string;
  Description: string;
  Auth: string;
  HTTPS: boolean;
  Cors: string;
  Link: string;
  Category: string;
}

export interface APIEntriesResponse {
  count: number;
  entries: APIEntry[];
}

export interface RandomEntryResponse {
  count: number;
  entries: APIEntry[];
}

export interface CategoryCount {
  name: string;
  y: number;
}
