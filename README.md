# Wanderlust Backend

This is the backend API for the Wanderlust Travels application.

## Prerequisites

- Node.js
- PostgreSQL

## Setup

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Variables:**
    Ensure you have a `.env` file in the root directory with the following content:
    ```env
    DATABASE_URL="postgresql://postgres:password@localhost:5432/wanderlust_db?schema=public"
    JWT_SECRET="your_super_secret_key_change_this"
    PORT=5000
    ```
    *Note: Update `DATABASE_URL` with your actual PostgreSQL credentials.*

3.  **Database Migration:**
    Run the following command to create the database tables:
    ```bash
    npx prisma migrate dev --name init
    ```

4.  **Seed Database:**
    Populate the database with initial data:
    ```bash
    npx prisma db seed
    ```

## Running the Server

- **Development Mode:**
  ```bash
  npm run dev
  ```

- **Production Build:**
  ```bash
  npm run build
  npm start
  ```

## API Endpoints

- **Auth:** `/api/auth`
- **Packages:** `/api/packages`
- **Hotels:** `/api/hotels`
- **Taxis:** `/api/taxis`
- **Bookings:** `/api/bookings`
