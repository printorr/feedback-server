# Printorr Feedback Server

A simple Node.js server for collecting user feedback and storing it in MongoDB.

## Features

- Single POST endpoint `/api/feedback` to accept feedback
- Stores feedback in MongoDB (cloud)
- CORS enabled for cross-origin requests
- Environment variable configuration

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure MongoDB:**

   - Create a MongoDB Atlas account (if you don't have one)
   - Create a new cluster
   - Get your connection string
   - Replace `your_mongodb_atlas_connection_string_here` in `.env` file

3. **Run the server:**

   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

## API Usage

### POST /api/feedback

Send feedback to the server.

**Request:**

```json
{
  "feedback": "Your feedback text here"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "Feedback saved successfully",
  "id": "feedback_document_id"
}
```

**Response (Error):**

```json
{
  "success": false,
  "message": "Error saving feedback",
  "error": "error_details"
}
```

### GET /

Health check endpoint.

**Response:**

```json
{
  "message": "Printorr Feedback Server is running!"
}
```

## Environment Variables

- `MONGODB_URI` - Your MongoDB Atlas connection string
- `PORT` - Server port (default: 3000)

## Testing

You can test the API using curl:

```bash
curl -X POST http://localhost:3000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"feedback": "This is a test feedback"}'
```
