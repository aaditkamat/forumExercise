import pgp from 'pg-promise';
import logger from 'jet-logger';

const connectionString: string = `postgres://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}`
    + `@${process.env.POSTGRES_HOST}:${process.env.POSTGRES_PORT}/${process.env.POSTGRES_DB}`;
logger.info(`Connecting to database: ${connectionString}`);
const db = pgp({})(connectionString);

export default db;
