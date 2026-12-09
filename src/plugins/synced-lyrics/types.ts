import type { LyricsLanguage } from './lyrics-language';
import type { ProviderName } from './providers';
import type { SongInfo } from '@/providers/song-info';

export type SyncedLyricsPluginConfig = {
  enabled: boolean;
  preferredProvider?: ProviderName;
  preciseTiming: boolean;
  showTimeCodes: boolean;
  defaultTextString: string | string[];
  showLyricsEvenIfInexact: boolean;
  lineEffect: LineEffect;
  romanization: boolean;
  bigRomanization: boolean;
  /** Wider lyrics panel and much bigger lyrics */
  bigLyrics?: boolean;
  koreanRomanizer?: KoreanRomanizer;
  convertChineseCharacter?:
    | 'simplifiedToTraditional'
    | 'traditionalToSimplified'
    | 'disabled';
};

// 'es-hangul': Revised Romanization (default)
// 'laotouzi': McCune-Reischauer with sound changes, romanized as sung
export type KoreanRomanizer = 'es-hangul' | 'laotouzi';

export type LineLyricsStatus = 'previous' | 'current' | 'upcoming';

export type LineLyricsWord = {
  timeInMs: number;
  word: string;
};

export type LineLyrics = {
  time: string;
  timeInMs: number;
  duration: number;

  text: string;
  words?: LineLyricsWord[];
  status: LineLyricsStatus;
};

export type LineEffect = 'fancy' | 'scale' | 'offset' | 'focus';

export interface LyricResult {
  title: string;
  artists: string[];

  lyrics?: string;
  lines?: LineLyrics[];

  /** Detected language of the returned lyrics */
  language?: LyricsLanguage;
  /** Languages found among all matching results */
  languages?: LyricsLanguage[];
}

// prettier-ignore
export type SearchSongInfo = Pick<SongInfo, 'title' | 'alternativeTitle' | 'artist' | 'album' | 'songDuration' | 'videoId' | 'tags'>;

export interface LyricProvider {
  name: string;
  baseUrl: string;

  search(songInfo: SearchSongInfo): Promise<LyricResult | null>;
}
