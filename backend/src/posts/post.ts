import {Like} from '../likes/like';
import {Comment} from '../comments/comment';

export interface ForumPost {
    id: number;
    userName: string;
    title: string;
    body: string;
    timestamp: Date;
    numLikes: number;
    numDislikes: number
    numComments: number;
}

export type ForumPostWithUserId = ForumPost & { userid: number };
export interface ForumPostInfo {
    forumPost: ForumPost;
    likes: Like[];
    comments: Comment[];
}