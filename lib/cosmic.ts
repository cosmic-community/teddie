import { createBucketClient } from '@cosmicjs/sdk'
import type { Talk, Speaker, Topic, Playlist } from '@/types'
import { hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export async function getAllTalks(): Promise<Talk[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'talks' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    const talks = response.objects as Talk[]
    return talks.sort((a, b) => {
      const dateA = new Date(a.metadata?.recorded_date || '').getTime()
      const dateB = new Date(b.metadata?.recorded_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch talks')
  }
}

export async function getFeaturedTalks(): Promise<Talk[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'talks', 'metadata.featured': true })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    return response.objects as Talk[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch featured talks')
  }
}

export async function getTalkBySlug(slug: string): Promise<Talk | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'talks', slug })
      .depth(1)
    
    return response.object as Talk
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch talk')
  }
}

export async function getAllSpeakers(): Promise<Speaker[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'speakers' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    return response.objects as Speaker[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch speakers')
  }
}

export async function getSpeakerBySlug(slug: string): Promise<Speaker | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'speakers', slug })
      .depth(1)
    
    return response.object as Speaker
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch speaker')
  }
}

export async function getTalksBySpeaker(speakerId: string): Promise<Talk[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'talks', 'metadata.speaker': speakerId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    return response.objects as Talk[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch talks by speaker')
  }
}

export async function getAllTopics(): Promise<Topic[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'topics' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    return response.objects as Topic[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch topics')
  }
}

export async function getTopicBySlug(slug: string): Promise<Topic | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'topics', slug })
      .depth(1)
    
    return response.object as Topic
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch topic')
  }
}

export async function getTalksByTopic(topicId: string): Promise<Talk[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'talks', 'metadata.topics': topicId })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    return response.objects as Talk[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch talks by topic')
  }
}

export async function getAllPlaylists(): Promise<Playlist[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'playlists' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    
    return response.objects as Playlist[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch playlists')
  }
}

export async function getPlaylistBySlug(slug: string): Promise<Playlist | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'playlists', slug })
      .depth(1)
    
    return response.object as Playlist
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch playlist')
  }
}