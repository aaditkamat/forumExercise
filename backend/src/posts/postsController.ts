import {Body, Controller, Get, Path, Post, Route, Tags} from "tsoa";
import {ForumPost, ForumPostInfo} from "./post";
import {PostsService} from "./postsService";
import {Like} from "../likes/like";
import {Comment} from "../comments/comment";

@Route("posts")
@Tags("Posts")
export class PostsController extends Controller {

    /**
     * Retrieves all the posts made on the forum.
     */
    @Get() public async getAllPosts(): Promise<ForumPost[] | null> {
        return new PostsService().getAllPosts();
    }

    /**
     * Retrieves the details of an existing post.
     * Supply the unique post ID and receive corresponding user details.
     * @param postId The unique ID of the post.
     */
    @Get("{postId}") public async getPost(@Path() postId: number): Promise<Partial<ForumPost> | null> {
        return new PostsService().getPost(postId);
    }

    /**
     * Creates a post based on specified post parameters.
     * @param requestBody The new post details.
     */
    @Post() public async createPost(@Body() requestBody: Partial<ForumPost>): Promise<Partial<ForumPost> | null> {
        return new PostsService().createPost(requestBody);
    }

    /**
     * Generates a like action for a specific post based on specified post parameters.
     * @param postId The unique ID of the post.
     * @param requestBody The parameters associated with the post liked
     */
    @Post("{postId}/like") public async likePost(@Path() postId: number, @Body() requestBody: Partial<Like>): Promise<Partial<ForumPost> | null> {
        return new PostsService().likePost(postId, requestBody);
    }

    /**
     * Generates a comment action for a specific post based on specified post parameters.
     * @param postId The unique ID of the post.
     * @param requestBody The parameters associated with the post commented
     */
    @Post("{postId}/comment") public async commentOnPost(@Path() postId: number, @Body() requestBody: Partial<Comment>): Promise<Partial<ForumPost> | null> {
        return new PostsService().commentOnPost(postId, requestBody);
    }

    /**
     * Retrieves all the relevant info associated with a post.
     * @param postId The unique ID of the post.
     */
    @Get("{postId}/info") public async getPostInfo(@Path() postId: number): Promise<Partial<ForumPostInfo>> {
        return new PostsService().getPostInfo(postId);
    }
}