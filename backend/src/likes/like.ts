import {Comment} from "../comments/comment";

export interface Like {
    id: number;
    postId: number;
    username: string;
    type: "like" | "dislike";
    createdAt: Date;
}


export type LikeWithUserId = Like & { userId: number };