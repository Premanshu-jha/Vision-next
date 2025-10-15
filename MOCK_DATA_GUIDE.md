# Using Mock Data (Temporary)

Your app is now using **hardcoded mock data** from JSON files so you can see it working while you build your Spring Boot backend.

## ✅ What's Working Now

All pages display data from JSON files:
- **10 courses** with complete information
- **5 instructors** with profiles and expertise
- **3 enrolled courses** in My Learning
- **4 upcoming live classes** with schedules
- **8 course categories**

## 📁 Mock Data Files

All data is stored in `client/src/data/`:
- `courses.json` - All available courses
- `instructors.json` - Instructor profiles
- `enrollments.json` - User enrollments
- `live-classes.json` - Upcoming live sessions
- `categories.json` - Course categories

## 🔄 How to Switch to Your Spring Boot Backend

When your backend is ready, just change **one line**:

**In `client/src/lib/mockData.ts`:**

Change this:
```typescript
export const USE_MOCK_DATA = true; // Set to false when your Spring Boot backend is ready
```

To this:
```typescript
export const USE_MOCK_DATA = false; // Now using real API
```

That's it! The app will automatically start calling your Spring Boot API instead of using mock data.

## 🎨 Customizing Mock Data

You can edit the JSON files to add more courses, change prices, or update any data:

```json
// Example: Edit client/src/data/courses.json
{
  "id": "11",
  "title": "Your New Course",
  "price": 99.99,
  "rating": 5.0,
  ...
}
```

The app will automatically reload with your changes.

## ⚠️ Important Notes

1. **This is temporary** - Mock data is only for development while you build your backend
2. **No persistence** - Changes (like enrolling in courses) won't be saved
3. **Limited functionality** - Some features like user login may not work fully
4. **Matches your schema** - All data follows the TypeScript types in `shared/schema.ts`

## 🚀 Next Steps

1. Build your Spring Boot backend using `SPRING_BOOT_API_SPEC.md`
2. Configure CORS on your backend
3. Set `VITE_API_URL` environment variable
4. Change `USE_MOCK_DATA = false`
5. Test with your real API
6. Publish when ready!

---

**Currently viewing mock data** ✓ - Your app is fully functional with sample data while you develop the backend.
