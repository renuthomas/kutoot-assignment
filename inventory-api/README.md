
# Simple Express REST API

A lightweight RESTful API built with Node.js and Express.js for managing items. Demonstrates all major HTTP methods with proper JSON responses and error handling.

##  Features

- Complete CRUD operations (Create, Read, Update, Delete)
- All HTTP verbs implemented: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- Proper HTTP status codes
- Input validation and type checking
- Request logging middleware
- Clean JSON responses with consistent structure
- In-memory data storage

## Tech Stack

- **Node.js**
- **Express.js**


## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/renuthomas/kutoot-assignment.git
   cd kutoot-assignment/inventory-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the server:
    ```bash
    node server.js
    ```
    
    Server will start at: **http://localhost:3000**

## API Endpoints

| Method   | Endpoint          | Description                  | Request Body          |
|----------|-------------------|------------------------------|-----------------------|
| `GET`    | `/`               | API information              | -                     |
| `GET`    | `/items`          | Get all items                | -                     |
| `GET`    | `/items/:id`      | Get single item              | -                     |
| `POST`   | `/items`          | Create new item              | `{ "name": "...", "price": number }` |
| `PUT`    | `/items/:id`      | Update entire item           | `{ "name": "...", "price": number }` |
| `PATCH`  | `/items/:id`      | Partial update               | Partial object        |
| `DELETE` | `/items/:id`      | Delete an item               | -                     |

## Example Requests

### 1. Get All Items
```bash
GET /items
```

**Response:**
```json
{
  "success": true,
  "message": "Items retrieved successfully",
  "data": [
    { "id": 1, "name": "Item 1", "price": 100 }
  ]
}
```

### 2. Create Item
```bash
POST /items
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Wireless Headphones",
  "price": 799
}
```

### 3. Partial Update (PATCH)
```bash
PATCH /items/1
```

**Body:**
```json
{
  "price": 899
}
```

## Error Handling

The API returns consistent error responses:

- `400 Bad Request` – Invalid input or missing fields
- `404 Not Found` – Resource doesn't exist
- `500 Internal Server Error` – Server errors
