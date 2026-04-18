export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Topic extends CosmicObject {
  type: 'topics';
  metadata: {
    name?: string;
    description?: string;
    cover_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Speaker extends CosmicObject {
  type: 'speakers';
  metadata: {
    full_name?: string;
    occupation?: string;
    biography?: string;
    photo?: {
      url: string;
      imgix_url: string;
    };
    website?: string;
  };
}

export interface Talk extends CosmicObject {
  type: 'talks';
  metadata: {
    title?: string;
    description?: string;
    thumbnail?: {
      url: string;
      imgix_url: string;
    };
    video_url?: string;
    duration?: number;
    recorded_date?: string;
    event?: string;
    views?: number;
    transcript?: string;
    speaker?: Speaker;
    topics?: Topic[];
    featured?: boolean;
  };
}

export interface Playlist extends CosmicObject {
  type: 'playlists';
  metadata: {
    title?: string;
    description?: string;
    cover_image?: {
      url: string;
      imgix_url: string;
    };
    talks?: Talk[];
    curator?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}