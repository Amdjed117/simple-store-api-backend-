# Store API

A RESTful API for managing and querying products, built with Node.js, Express, and MongoDB.

## Features

- Product CRUD operations
- Filtering, sorting, field selection, and pagination
- MongoDB database integration (Mongoose)
- Error handling middleware
- Environment variable support with `.env`
- Modern JavaScript (async/await)

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- MongoDB Atlas account or local MongoDB instance

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Amdjed117/Task-Manager-.git
   cd Task-Manager-/04-store-api/starter
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `starter` folder and add your MongoDB connection string:
   ```env
   MONGO_URI=your_mongodb_connection_string
   ```

### Running the App

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port set in your `.env`).

## API Endpoints

- `GET    /api/v1/products` - Get all products (supports filtering, sorting, field selection, pagination)
- `GET    /api/v1/products/:id` - Get a single product by ID
- `POST   /api/v1/products` - Create a new product
- `PATCH  /api/v1/products/:id` - Update a product
- `DELETE /api/v1/products/:id` - Delete a product

## Project Structure

```
04-store-api/
  starter/
    controllers/
    models/
    routes/
    .env
    app.js
    package.json
```

## License

MIT

---

> Built for learning and practice by [Amdjed117](https://github.com/Amdjed117)
