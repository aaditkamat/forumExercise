export interface Comment {
    id: number;
    postId: number;
    username: string;
    title: string;
    body: string;
    createdAt: Date;
}

export type CommentWithUserId = Comment & { userId: number };
