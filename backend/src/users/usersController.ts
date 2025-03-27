import {Body, Controller, Get, Path, Post, Route, Tags} from "tsoa";
import {UsersService} from "./usersService";
import {User} from './user';
import logger from 'jet-logger';

@Route("users")
@Tags("Users")
export class UsersController extends Controller {

    /**
     * Retrieves the information of all the users on the forum.
     */
    @Get() public async getAllUsers(): Promise<User[]> {
        return new UsersService().getAllUsers();
    }

    /**
     * Retrieves the information of all the users on the forum.
     */
    @Get("{userId}") public async getUser(@Path("userId") userId: number): Promise<User | null> {
        return new UsersService().getUser(userId);
    }

    /**
     * Retrieves the information of all the users on the forum.
     */
    @Post("/login") public async loginUser(@Body() requestBody: Partial<User>): Promise<Partial<User>> {
        return new UsersService().loginUser(requestBody);
    }

    /**
     * Retrieves the information of all the users on the forum.
     */
    @Post("/register") public async registerUser(@Body() requestBody: Partial<User>): Promise<Partial<User> | null> {
        logger.info(`${requestBody}`);
        return new UsersService().registerUser(requestBody);
    }
}