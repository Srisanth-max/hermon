export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  views: string;
}

export interface Lyric {
  id: string;
  titleEn: string; // English transliteration title
  titleTe: string; // Telugu title
  content: string; // Full lyrics in Telugu
  startingLetter: string; // For the grid filter
}

export enum Tab {
  LYRICS = 'lyrics',
  SONGS = 'songs',
  FAVORITES = 'favorites',
  PROFILE = 'profile'
}

export interface TeluguChar {
  char: string;
  type: 'vowel' | 'consonant' | 'special';
}