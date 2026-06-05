# Smart Contact Management System

A RESTful Contact Management API built using **Node.js**, **Express.js**, and **MongoDB**. This application allows users to securely manage contacts with full CRUD (Create, Read, Update, Delete) functionality and efficient data handling.

## Features

* Create new contacts
* View all contacts
* Get contact details by ID
* Update existing contacts
* Delete contacts
* User authentication and authorization
* RESTful API architecture
* MongoDB database integration
* API testing using Postman

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Postman

## Project Structure

```text
config/
controllers/
middleware/
models/
routes/
server.js
package.json
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/contact-api.git
```

2. Navigate to the project folder

```bash
cd contact-api
```

3. Install dependencies

```bash
npm install
```

4. Create a .env file and add the required environment variables

```env
PORT=5000
CONNECTION_STRING=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_secret_key
```

5. Start the server

```bash
npm start
```

## API Endpoints

### Authentication

* POST /api/users/register
* POST /api/users/login
* GET /api/users/current

### Contacts

* GET /api/contacts
* POST /api/contacts
* GET /api/contacts/:id
* PUT /api/contacts/:id
* DELETE /api/contacts/:id

## Testing

API endpoints were tested using Postman to ensure reliable request handling, proper validation, and error management.

## Achievements

* Developed a Contact Management REST API using Node.js, Express.js, and MongoDB.
* Enabled seamless CRUD operations and improved data retrieval efficiency.
* Implemented RESTful architecture and API testing with Postman.
* Reduced response handling errors and ensured reliable backend performance.

## Future Enhancements

* Contact search and filtering
* Pagination support
* Role-based access control
* API documentation using Swagger

