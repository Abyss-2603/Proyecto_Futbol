export interface Match {
    id: number;
    jornada: number;
    home_team: string;
    away_team: string;
    home_score: number;
    away_score: number;
    status: 'pending' | 'live' | 'finished';
    time?: string;
    league?: string;
    events?: any[];
}