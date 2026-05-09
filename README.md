# School Management API

This is a Node.js REST API using Express and MySQL for managing school locations. It allows you to add schools and list them based on their proximity to a given user's coordinates.

## Features
- **POST `/addSchool`**: Add a new school with name, address, latitude, and longitude. Validates input data.
- **GET `/listSchools`**: Fetch all schools sorted by their geographical proximity to a specified user's latitude and longitude using the Haversine formula.

## Prerequisites
- [Node.js](https://nodejs.org/) (v14 or newer)
- [MySQL](https://www.mysql.com/) server running

## Setup Instructions

1. **Clone the repository / Navigate to the folder**
   \`\`\`bash
   cd c:\Users\Amir\OneDrive\Desktop\Backend_Assignment
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Database Configuration**
   - Ensure your MySQL server is running.
   - Create a database in MySQL named `school_db` (or whatever you prefer).
   - Configure the `.env` file with your MySQL credentials:
     \`\`\`env
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_password
     DB_NAME=school_db
     PORT=3000
     \`\`\`

4. **Run the Application**
   \`\`\`bash
   node index.js
   \`\`\`
   *(The server will automatically create the `schools` table if it does not exist).*

## API Endpoints

### 1. Add School
**Endpoint:** `/addSchool`  
**Method:** `POST`  
**Payload Example:**
\`\`\`json
{
    "name": "Greenwood High School",
    "address": "123 Park Avenue, NY",
    "latitude": 40.712776,
    "longitude": -74.005974
}
\`\`\`

### 2. List Schools
**Endpoint:** `/listSchools`  
**Method:** `GET`  
**Parameters:** `latitude`, `longitude`  
**Example Request:**
\`\`\`
GET /listSchools?latitude=40.7128&longitude=-74.0060
\`\`\`

## Testing with Postman
1. Open Postman.
2. Click on **Import**.
3. Select the file `School_Management_API.postman_collection.json` located in this directory.
4. Set the `base_url` variable to your deployment URL if hosting (default is `http://localhost:3000`).
5. Run the requests.

## Deployment Guide (Hosting)
To deploy this API for free:

### 1. Free MySQL Database (Aiven / Clever Cloud / PlanetScale)
- Sign up for a free tier at [Aiven.io](https://aiven.io/) or [Clever Cloud](https://www.clever-cloud.com/).
- Create a MySQL instance.
- Copy the provided Host, User, Password, and Database Name.

### 2. Hosting the Node.js API (Render / Railway)
- Push your code to a GitHub repository.
- Sign up for [Render.com](https://render.com/) or [Railway.app](https://railway.app/).
- Create a **New Web Service**.
- Connect your GitHub repository.
- Set the build command to `npm install`.
- Set the start command to `node index.js`.
- Under the **Environment Variables** section on Render, add the variables matching your `.env` file (but using the credentials from your hosted MySQL database).
- Click Deploy! Render will give you a live URL (e.g., `https://your-api.onrender.com`).

*(Once deployed, update the `base_url` variable in Postman to point to the live URL).*
