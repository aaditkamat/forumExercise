import { User } from "../users/user";
import {ForumPost, ForumPostWithUserId, ForumPostInfo} from "./post";
import {Like, LikeWithUserId} from "../likes/like";
import {Comment, CommentWithUserId} from "../comments/comment";
import db from "../../util/db";
import _ from "lodash";
import logger from 'jet-logger';

export class PostsService {
    public async getAllPosts(): Promise<ForumPost[]> {
        const query = `SELECT *
                       FROM POSTS`;
        return db.manyOrNone<ForumPost>(query);
    }

    public async getPost(postId: number): Promise<ForumPost | null> {
        const query = `SELECT *
                       FROM POSTS
                       WHERE id = ${postId}`;
        return db.oneOrNone<ForumPost | null>(query);
    }

    public async createPost(requestBody: Partial<ForumPost>): Promise<Partial<ForumPost> | null> {
        const usersQuery = `SELECT *
                     FROM USERS
                     WHERE username = '${requestBody['userName']}'`;
        const user: User | null = await db.oneOrNone<User | null>(usersQuery);
        if (!user) {
            logger.err(`User with ${requestBody['userName']} not found`);
            return {};
        }
        let newForumPost: Partial<ForumPostWithUserId> = _.clone(requestBody);
        delete newForumPost['userName'];
        newForumPost['userid'] = user['id'];
        const postsQuery = `INSERT INTO POSTS (${_.keys(newForumPost)})
                       VALUES (${_.values(newForumPost).map(val => typeof val === typeof "" ? `'${val}'` : val)})
                       RETURNING id`;
        logger.info(`createPost query: ${postsQuery}`);
        return db.oneOrNone<ForumPost | null>(postsQuery);
    }

    private async fetchUserId(postId: number, requestBody: Partial<Like> | Partial<Comment>): Promise<number | null> {
        const postsQuery = `SELECT *
                            FROM POSTS
                            WHERE id = ${postId}`;
        const forumPost: Partial<ForumPost | null> = await db.oneOrNone<ForumPost | null>(postsQuery);
        if (!forumPost) {
            logger.err(`Post with id ${postId} not found`);
            return null;
        }
        const usersQuery = `SELECT * FROM USERS WHERE username = '${requestBody['username']}'`;
        const user: User | null = await db.oneOrNone<User | null>(usersQuery);
        if (!user) {
            logger.err(`User with ${requestBody['username']} not found`);
            return null;
        }
        return user['id'];
    }

    public async likePost(postId: number, requestBody: Partial<Like>): Promise<Partial<ForumPost> | null> {
        const userId: number | null = await this.fetchUserId(postId, requestBody);
        if (!userId) {
            return null;
        }
        const like: Partial<LikeWithUserId> = _.clone(requestBody);
        delete like['username'];
        like['userId'] = userId;
        const likesQuery = `INSERT INTO LIKES (${[..._.keys(requestBody), "postId"]})
                 VALUES (${[..._.values(requestBody).map(val => typeof val === typeof "" ? `'${val}'` : val), postId]})
                 RETURNING id`;
        return db.oneOrNone(likesQuery);
    }
    public async commentOnPost(postId: number, requestBody: Partial<Comment>): Promise<Partial<ForumPost> | null> {
        const userId: number | null = await this.fetchUserId(postId, requestBody);
        if (!userId) {
            return null;
        }
        const comment: Partial<CommentWithUserId> = _.clone(requestBody);
        delete comment['username'];
        comment['userId'] = userId;
        const commentsQuery = `INSERT INTO COMMENTS (${[..._.keys(comment), "postId"]})
                               VALUES (${[..._.values(comment).map(val => typeof val === typeof "" ? `'${val}'` : val), postId]})
                               RETURNING id`;
        logger.info(`commentOnPost query: ${commentsQuery}`);
        return db.oneOrNone(commentsQuery);
    }


    public async getPostInfo(postId: number): Promise<Partial<ForumPostInfo>> {
        const postsQuery = `SELECT *
                            FROM POSTS
                            WHERE id = ${postId}`;
        const forumPost: ForumPost | null = await db.oneOrNone<ForumPost | null>(postsQuery);
        if (!forumPost) {
            logger.err(`Post with id ${postId} not found`);
            return {};
        }
        const likesQuery = `SELECT *
                            FROM LIKES
                            WHERE id = ${forumPost['id']}`;
        const commentsQuery = `SELECT *
                               FROM COMMENTS
                               WHERE id = ${forumPost['id']}`;
        const likes: Like[] | null = await db.manyOrNone<Like>(likesQuery);
        const comments: Comment[] | null = await db.manyOrNone<Comment>(commentsQuery);
        return {
            ...forumPost, likes: likes, comments: comments
        }
    }
}