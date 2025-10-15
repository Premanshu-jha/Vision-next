# Vision Next Learning - Frontend Only Setup

This guide explains how to run the frontend with your own Spring Boot backend.

## Overview

The frontend is now configured to use **Axios** to connect to your Spring Boot backend. All API calls will be made to your backend server URL.

## Configuration

### 1. Set Your Backend URL

Create a `.env` file in the root directory (copy from `.env.example`):

```bash
VITE_API_URL=http://localhost:8080
```

**For Production:**
```bash
VITE_API_URL=https://your-springboot-backend.com
```

### 2. API Configuration

The API client is configured in `client/src/lib/api.ts`:
- Base URL comes from `VITE_API_URL` environment variable
- Axios instance includes credentials for session/cookie support
- Interceptors for auth token handling (customize as needed)

### 3. Expected API Endpoints

Your Spring Boot backend should implement these endpoints:

#### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/featured` - Featured courses
- `GET /api/courses/:id` - Course details
- `GET /api/courses/:id/lessons` - Course lessons

#### Instructors
- `GET /api/instructors` - List all instructors
- `GET /api/instructors/:id` - Instructor profile

#### Enrollments
- `GET /api/enrollments` - User enrollments
- `POST /api/enrollments` - Enroll in course
- `GET /api/enrollments/:id/progress` - Progress tracking

#### Live Classes
- `GET /api/live-classes` - Upcoming live classes

#### User
- `GET /api/user` - Current user profile
- `PUT /api/user` - Update profile
- `PUT /api/user/settings` - Update settings

## Running the Frontend

### Development Mode

**Option 1: Using the script**
```bash
chmod +x start-frontend.sh
./start-frontend.sh
```

**Option 2: Direct command**
```bash
cd client && vite --host 0.0.0.0 --port 5000
```

The frontend will be available at `http://0.0.0.0:5000`

### Building for Production

```bash
vite build
```

Build output will be in `dist/public/`

## Authentication Setup

The frontend supports multiple auth patterns:

### Option 1: JWT Tokens
Uncomment the token handling in `client/src/lib/api.ts`:
```typescript
// Add auth token
const token = localStorage.getItem('token');
if (token) {
  config.headers.Authorization = `Bearer ${token}`;
}
```

### Option 2: Session Cookies
Already configured with `withCredentials: true`

### Option 3: Custom Headers
Add your custom auth headers in the request interceptor

## CORS Configuration

Make sure your Spring Boot backend allows CORS from your frontend domain:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5000", "https://your-frontend.replit.app")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowCredentials(true);
    }
}
```

## Response Format

The frontend expects JSON responses with this structure:

**Success:**
```json
{
  "id": 1,
  "title": "Course Title",
  ...
}
```

**List:**
```json
[
  { "id": 1, ... },
  { "id": 2, ... }
]
```

**Error:**
```json
{
  "error": "Error message",
  "status": 400
}
```

## Publishing Frontend Only

### On Replit

1. The frontend is already configured for static deployment
2. Make sure your `.env` has the production backend URL
3. Click **Publish** → Choose **Static Deployment**
4. Your frontend will be deployed with a `.replit.app` URL

### Using the Build Output

The `vite build` command creates a static site in `dist/public/`:
- Can be deployed to any static hosting (Netlify, Vercel, etc.)
- Or served by your Spring Boot app as static resources

## Troubleshooting

### API Calls Failing
- Check `VITE_API_URL` is set correctly
- Verify CORS is configured on backend
- Check browser console for errors
- Use browser DevTools Network tab

### Authentication Not Working
- Ensure `withCredentials: true` is set
- Check cookies are being sent
- Verify backend session/JWT handling

### Build Errors
- Run `npm install` to ensure all dependencies
- Check TypeScript errors with `npm run check`

## File Structure

```
client/
├── src/
│   ├── lib/
│   │   ├── api.ts          # Axios configuration
│   │   └── queryClient.ts  # React Query with Axios
│   ├── pages/              # All page components
│   └── components/         # Reusable components
├── .env.example            # Environment template
└── vite.config.ts          # Vite configuration
```

## Next Steps

1. ✅ Configure `.env` with your Spring Boot URL
2. ✅ Implement the required API endpoints in Spring Boot
3. ✅ Configure CORS on your backend
4. ✅ Run the frontend: `./start-frontend.sh`
5. ✅ Test all features work with your backend
6. ✅ Publish the frontend when ready

---

**Need help?** Check the browser console and network tab for debugging information.
