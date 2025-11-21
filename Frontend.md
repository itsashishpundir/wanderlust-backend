# Frontend Integration Instructions

This guide details how to connect your React frontend to the Wanderlust Node.js/Express backend.

## Prerequisites

1.  **Backend Running**: Ensure your backend server is running on `http://localhost:5000`.
2.  **Frontend Project**: You should have your React frontend project open.

## 1. Environment Setup

Create or update the `.env` file in your **Frontend** project root to include the backend API URL.

```env
VITE_API_URL=http://localhost:5000/api
```
*(Note: If you are using Create React App instead of Vite, use `REACT_APP_API_URL`)*

## 2. Create an API Client (Optional but Recommended)

Create a file `src/services/api.ts` to handle API requests cleanly.

```typescript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

## 3. Authentication (Login/Signup)

Update your Login and Signup components to use the backend API.

**Example: Login Component**
```typescript
import api from '../services/api';

const handleLogin = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    const { token, user } = response.data;
    
    // Save token and user info
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    // Redirect or update state
    console.log('Logged in successfully!');
  } catch (error) {
    console.error('Login failed:', error.response?.data?.message);
  }
};
```

## 4. Fetching Data (Packages, Hotels, Taxis)

Replace your hardcoded `constants.ts` data with API calls.

**Example: Packages Component**
```typescript
import { useEffect, useState } from 'react';
import api from '../services/api';

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await api.get('/packages');
        setPackages(response.data.packages);
      } catch (error) {
        console.error('Error fetching packages:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} data={pkg} />
      ))}
    </div>
  );
};
```

## 5. Making a Booking

Update your booking form to send data to the backend.

```typescript
const handleBooking = async (serviceId, serviceType, date, amount) => {
  try {
    await api.post('/bookings', {
      serviceId,
      serviceType, // 'PACKAGE', 'HOTEL', or 'TAXI'
      date,
      amount
    });
    alert('Booking successful!');
  } catch (error) {
    alert('Booking failed: ' + error.response?.data?.message);
  }
};
```

## 6. Type Definitions

Ensure your frontend TypeScript interfaces match the backend data.

```typescript
export interface Package {
  id: string;
  title: string;
  location: string;
  price: number;
  durationDays: number;
  image: string;
  description: string;
  category: string;
  rating: number;
  reviewsCount: number;
  itinerary: string[];
}
// Add similar interfaces for Hotel, Taxi, User, Booking
```
