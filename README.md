# Test Node.js App for IDP

A simple Express.js application with Postgres integration to test the IDP deployment platform.

## Features
- Express web server on port 3000
- Postgres database connection
- Health check endpoint
- Environment-aware configuration

## Endpoints
- `GET /` - Main endpoint with database connectivity test
- `GET /health` - Health check
- `GET /info` - Application information

## Local Development
```bash
npm install
npm start
```

## Deploy with IDP
```bash
./idp deploy --repo=/home/orion/test-node-app --app=testapp --db=postgres
```
