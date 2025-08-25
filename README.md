# Robo Call API

A simple AWS SAM application with API Gateway and Lambda for appointment management using ES modules.

## Prerequisites

- AWS CLI configured with appropriate credentials
- AWS SAM CLI installed
- Node.js 18.x or later

## Project Structure

```
robo-call/
├── template.yaml          # SAM template
├── package.json           # Node.js configuration with ES modules
├── app.js                 # Lambda function handler
├── appointment.js         # Appointment functions module
└── README.md             # This file
```

## Deployment

1. Build the application:
```bash
sam build
```

2. Deploy the application:
```bash
sam deploy --guided
```

Follow the prompts to configure your deployment. The guided deployment will ask for:
- Stack name (e.g., `tool-call-endpoints`)
- AWS Region
- Confirm changes before deploy
- Allow SAM to create IAM roles

## API Endpoints

After deployment, you'll get an API Gateway URL. The available endpoints are:

### Create Appointment
- **Method**: POST
- **Path**: `/appointment/create`
- **Response**: Returns a mock appointment ID

Example:
```bash
curl -X POST https://your-api-id.execute-api.region.amazonaws.com/Prod/appointment/create
```

### Get Appointment
- **Method**: GET
- **Path**: `/appointment/get`
- **Response**: Returns mock appointment data

Example:
```bash
curl https://your-api-id.execute-api.region.amazonaws.com/Prod/appointment/get
```

## Local Testing

To test locally:

```bash
sam local start-api
```

Then test with:
```bash
curl -X POST http://localhost:3000/appointment/create
curl http://localhost:3000/appointment/get
```

## ES Modules

This project uses ES modules (`import`/`export`) instead of CommonJS (`require`/`exports`). The `package.json` includes `"type": "module"` to enable this functionality.

## Cleanup

To delete the deployed resources:

```bash
sam delete
