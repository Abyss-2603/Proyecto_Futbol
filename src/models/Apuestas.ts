export interface Apuestas {
    id?: number;
    user_id: number;
    match_id: number;
    home_score: number;
    away_score: number;
    points_earned?: number;
}