export interface Player {
  name: string;
  runs?: number;
  balls?: number;
  wickets?: number;
  overs?: number;
  maidens?: number;
  runsConceded?: number;
}

export interface TeamScore {
  name: string;
  shortName: string;
  score: string;
  wickets: number;
  overs: string;
  isBatting: boolean;
  logoColor: string;
}

export interface MatchState {
  team1: TeamScore;
  team2: TeamScore;
  onStrike: string;
  nonStriker: string;
  bowler: string;
  bowlerStats: string;
  venue: string;
  status: string;
  target?: number | null;
  lastUpdate: string;
  toss: string;
  funnyCommentary?: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  accuracy: number;
  points: number;
  isCurrentUser?: boolean;
}

export interface HistoricalRecord {
  tournament: string;
  year: string;
  winner: string;
  runnerUp: string;
  topPerformer: string;
}

export interface UserProfile {
  name: string;
  rank: number;
  accuracy: number;
  equity: number;
  streak: number;
  level: number;
}

export interface Mission {
  id: string;
  title: string;
  reward: string;
  progress: number;
}

export interface CommentaryItem {
  id: string;
  ball: string;
  text: string;
  isHighlight: boolean;
  timestamp: string;
}

export interface StatRecord {
  year: string;
  winner: string;
  runnerUp: string;
  orangeCap: string;
  purpleCap: string;
}
