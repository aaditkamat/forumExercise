import {User} from "./user";
import db from "../../util/db";
import jwt, {JwtPayload} from "jsonwebtoken";
import _ from "lodash";
import logger from 'jet-logger';

export class UsersService {
    public async getAllUsers(): Promise<User[]> {
        const query = "SELECT * FROM USERS";
        return db.manyOrNone(query);
    }

    public async getUser(userId: number): Promise<User | null> {
        const query = `SELECT *
                       FROM USERS
                       WHERE id = ${userId}`;
        return db.oneOrNone<User | null>(query);
    }

    public async loginUser(requestBody: Partial<User>): Promise<Partial<User>> {
        const email: string = (requestBody['email'] as string);
        const query = `SELECT *
                       FROM USERS
                       WHERE email = '${email}'`;
        logger.info(`loginUser query: ${query}`);
        const user: User | null = await db.oneOrNone<User | null>(query);
        if (!user) {
            logger.err(`User with ${email} not found`);
            return {};
        }
        logger.info(`Logging in user with ${email}`);
        const secret: string = requestBody['passwordHash'] as string;
        const decoded: JwtPayload = jwt.verify(user['token'], secret) as JwtPayload;
        return decoded.id;
    }

    public async registerUser(requestBody: Partial<User>): Promise<Partial<User> | null> {
        logger.info(`Registering user with ${requestBody}`);
        const secret: string = requestBody['passwordHash'] as string;
        // Sign user details with hash of password as secret
        const token: string = jwt.sign({
            data: requestBody
        }, secret);
        const query = `INSERT INTO USERS (${[..._.keys(requestBody), 'token']})
                       VALUES (${[..._.values(requestBody).map(val => typeof val === typeof "" ? `'${val}'`: val), `'${token}'`]}) RETURNING id`;

        logger.info(`Query: ${query}`);
        return db.oneOrNone<User | null>(query);
    }
}