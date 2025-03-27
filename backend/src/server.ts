import logger from 'jet-logger';
import { app } from './app';
app.listen(process.env.PORT,
    () => logger.info(`Express server started on port: ${process.env.PORT}`));
