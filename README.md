## About

This project was bootstrapped with [express-generator-typescript](https://github.com/seanpmaxwell/express-generator-typescript).
All the relevant backend source code is located in the `backend/` folder.

## Available Scripts

### `npm run build`
Generates the OpenAPI documentation in JSON format and the routes within the API in the `build/` folder.

### `npm run clean-install`

Remove the existing `node_modules/` folder, `package-lock.json`, and reinstall all library modules.

### `npm run clean-install`

Remove the existing `node_modules/` folder, `package-lock.json`, and reinstall all library modules.


### `npm run dev` or `npm run dev:hot` (hot reloading)

Run the server in development mode.<br/>


### `npm start`

Run the server in production mode.<br/>


### `npm run type-check`

Check for typescript errors.

### Setting up the database
The `db/init.sql` file is used to initialize the PostgreSQL database with the required tables.

The `docker-compose.yml` file is used to run the PostgreSQL database in a docker container.

## Setting up the OpenAPI specification
After setting up the database, execute these commands:
```bash
npm run build
npm run dev # or npm run dev:hot
```
Now go to your browser and access the OpenAPI specification at `http://localhost:3000/api-docs`.

## Author
[Aadit Kamat](https://github.com/aaditkamat)
