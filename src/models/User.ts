export interface User {
    id?: number;
    username: string;
    email: string;
    password?: string;
    points?: number;
    avatar?: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}