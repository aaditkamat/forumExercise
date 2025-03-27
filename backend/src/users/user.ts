export interface User {
    id: number;
    username: string;
    email: string;
    passwordHash: string;
    token: string;
    createdAt: Date;
}