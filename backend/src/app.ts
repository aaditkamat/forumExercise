import morgan from 'morgan';
import helmet from 'helmet';
import express, {NextFunction, Request, Response} from 'express';
import logger from 'jet-logger';
import swaggerUi from 'swagger-ui-express';
import {getReasonPhrase, StatusCodes} from "http-status-codes";
import {NodeEnvs} from '../common/constants';
import {RegisterRoutes} from "../build/routes";
import swaggerDocument from "../build/swagger.json";

export const app = express();

// **** Middleware **** //

// Basic middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// Show routes called in console during development
if (process.env.NODE_ENV === NodeEnvs.Dev) {
    app.use(morgan('dev'));
}

// Security
if (process.env.NODE_ENV === NodeEnvs.Production) {
   app.use(helmet());
}

// Add error handler
app.use((err: Error, _: Request, res: Response, next: NextFunction) => {
    if (process.env.NODE_ENV !== 'test') {
        logger.err(err, true);
    }
    res.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .send({
            error: getReasonPhrase(StatusCodes.INTERNAL_SERVER_ERROR)
        });
    return next(err);
});

// **** Add API routes **** //
RegisterRoutes(app);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
