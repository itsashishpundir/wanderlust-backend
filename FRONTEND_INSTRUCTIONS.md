# Frontend Implementation Instructions

## 1. Backend Updates Summary
The backend has been updated with the following changes:
- **New Entity:** `Homestay` (similar to Hotel).
- **New Endpoints:**
  - `/api/homestays` (CRUD operations)
  - `/api/blogs` (CRUD operations)
  - `/api/upload` (Image upload service)
- **Schema Changes:**
  - `ServiceType` enum now includes `HOMESTAY`.
  - `image` fields are now **optional** for Packages, Hotels, Taxis, Homestays, and Blogs.

## 2. Action Items for Frontend Agent

### A. Image Upload Integration (Priority)
**Goal:** Replace static image URL text inputs with real file uploads.
1.  **Create an `ImageUpload` Component:**
    -   Input type: `file`.
    -   On selection, send `POST` request to `http://localhost:5000/api/upload` with `FormData` (key: `image`).
    -   Receive response: `{ "imageUrl": "/assets/images/..." }`.
    -   Pass this URL back to the parent form to be saved in the database.
2.  **Update Admin Forms:**
    -   Modify **Add/Edit Package**, **Add/Edit Hotel**, **Add/Edit Taxi**, and **Add/Edit Blog** forms.
    -   Replace the "Image URL" text field with the new `ImageUpload` component.

### B. Homestay Feature Implementation
**Goal:** Add full support for Homestays.
1.  **API Service:**
    -   Create `homestay.service.ts` (or equivalent) to handle GET, POST, PUT, DELETE for `/api/homestays`.
2.  **UI Components:**
    -   **Homestay List:** Create a page to list all homestays (similar to Hotels).
    -   **Homestay Details:** Create a detailed view for a single homestay.
    -   **Admin Form:** Create a form to Add/Edit Homestays (Fields: Name, Location, Price Per Night, Amenities, Description, Image).
3.  **Navigation:**
    -   Add "Homestays" link to the main Navbar.

### C. Blog & Dynamic Image Handling
**Goal:** Handle cases where images are missing (Alt text fallback).
1.  **Blog Display:**
    -   Update `BlogCard` and `BlogPost` components.
    -   **Logic:** Check if `post.image` exists.
        -   *If yes:* Display the image.
        -   *If no:* Display a styled placeholder div containing the **Post Title** (Alt text) or a default generic image.
2.  **Global Image Handling:**
    -   Apply similar "missing image" logic to Hotels, Taxis, and Packages if they don't have an image uploaded.

### D. Booking System Update
1.  **Update Booking Form:**
    -   Ensure the booking logic supports the new `HOMESTAY` service type when a user tries to book a homestay.

## 3. API Endpoints Reference
- **Upload:** `POST /api/upload` (Content-Type: multipart/form-data)
- **Homestays:** `GET /api/homestays`, `POST /api/homestays` (Admin)
- **Blogs:** `GET /api/blogs`, `POST /api/blogs` (Admin)
