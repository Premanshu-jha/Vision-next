# How Your App Works - Simple Frontend Setup

Your app is now **super simple** - just frontend with JSON data files. No backend complexity!

## 📁 File Structure

```
client/src/
├── data/               # JSON files with your data
│   ├── courses.json
│   ├── instructors.json
│   ├── enrollments.json
│   ├── live-classes.json
│   └── categories.json
│
├── lib/
│   ├── data.ts        # Simple functions to fetch from JSON
│   └── queryClient.ts # Routes queries to the right function
│
└── pages/             # Your React pages
```

## 🎯 How It Works

### 1. **JSON Files Store Your Data**
All your data lives in simple JSON files:
- `courses.json` - 10 sample courses
- `instructors.json` - 5 instructors
- `enrollments.json` - 3 enrolled courses
- `live-classes.json` - 4 upcoming classes
- `categories.json` - 8 course categories

### 2. **Simple Fetch Functions**
`client/src/lib/data.ts` has simple async functions:

```typescript
// Get all courses
export async function getCourses() {
  await delay(200); // Feels like a real API
  return coursesData;
}

// Get one course
export async function getCourse(id: string) {
  await delay(200);
  return coursesData.find(c => c.id === id);
}
```

That's it! No Express, no database, no schemas.

### 3. **React Query Connects Everything**
Your pages use React Query to fetch data:

```typescript
// In any page component
const { data: courses } = useQuery({
  queryKey: ["courses"],
});
```

The `queryClient.ts` routes this to the right function in `data.ts`.

## 🛠️ How to Customize

### Add More Data
Just edit the JSON files:

```json
// client/src/data/courses.json
{
  "id": "11",
  "title": "Your New Course",
  "price": 49.99,
  ...
}
```

The app updates automatically!

### Add New Data Functions
Edit `client/src/lib/data.ts`:

```typescript
export async function getNewData() {
  await delay();
  return myData;
}
```

Then update `queryClient.ts` to route to it.

## 🚀 What's Running

While there's technically an Express server running in the background (it comes with the template), **it's not being used for your data**. All data comes from:

1. JSON files → 
2. data.ts functions → 
3. React Query → 
4. Your pages

No API routes, no database queries, no backend logic. Just simple JSON and fetch functions!

## ✅ This Setup is Perfect For:
- Prototyping and demos
- Getting the frontend working first
- Learning React and UI design
- Showing clients a working mockup

When you're ready to add a real backend, you can replace the data.ts functions with actual API calls - the rest of your app stays the same!
