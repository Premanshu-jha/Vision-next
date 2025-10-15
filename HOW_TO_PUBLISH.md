# How to Publish Frontend Only on Replit

This guide shows you how to publish just the Vision Next Learning frontend to Replit, which will connect to your Spring Boot backend.

## Step 1: Configure Your Backend URL

1. Create a `.env` file in the root directory:
```bash
VITE_API_URL=https://your-springboot-backend.com
```

Replace `https://your-springboot-backend.com` with your actual Spring Boot server URL.

## Step 2: Prepare for Publishing

The frontend is already configured to be published as a static site. When you publish:

1. Click the **Publish** button in Replit
2. Choose **Static Deployment** (best for frontend-only apps)
3. Configure the deployment:
   - **Build command:** `vite build`
   - **Output directory:** `dist/public`
   - **Environment variables:** Add `VITE_API_URL` with your backend URL

## Step 3: Alternative - Using Autoscale Deployment

If you want the frontend to run with a dev server:

1. Click **Publish** → **Autoscale Deployment**
2. Configure:
   - **Build command:** `npm install`
   - **Run command:** `vite --host 0.0.0.0 --port 5000`
   - **Environment variables:** Add `VITE_API_URL`

## Step 4: Verify Your Backend CORS

Your Spring Boot backend must allow requests from your Replit frontend:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "https://your-repl-name.your-username.repl.co",
                    "https://*.replit.app"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowCredentials(true);
    }
}
```

## Running Locally for Testing

Before publishing, test locally:

```bash
# Set your backend URL
export VITE_API_URL=http://localhost:8080

# Run the frontend
./start-frontend.sh

# Or manually:
cd client && vite --host 0.0.0.0 --port 5000
```

## Troubleshooting Publishing

### Build Fails
- Ensure all dependencies are installed
- Check TypeScript errors: `npm run check`
- Verify environment variables are set

### Can't Connect to Backend
- Check `VITE_API_URL` is set correctly in deployment
- Verify CORS is configured on your Spring Boot backend
- Check browser console for CORS errors

### Static Assets Not Loading
- Ensure `base` in `vite.config.ts` is set correctly
- Check asset paths are relative, not absolute

## After Publishing

1. You'll get a `.replit.app` URL for your frontend
2. Add this URL to your Spring Boot CORS configuration
3. Test all features work end-to-end
4. Optional: Add a custom domain in Replit settings

## Environment Variables in Production

In Replit deployment settings, add:
- `VITE_API_URL` - Your Spring Boot backend URL
- Any other `VITE_*` variables your app needs

**Note:** Only variables prefixed with `VITE_` are available to the frontend.

## File Checklist

Before publishing, ensure you have:
- ✅ `.env` file with `VITE_API_URL`
- ✅ CORS configured on Spring Boot backend
- ✅ All API endpoints implemented (see `SPRING_BOOT_API_SPEC.md`)
- ✅ Frontend tested locally with your backend
- ✅ Build succeeds: `vite build`

---

**Quick Publish Steps:**
1. ✅ Set `VITE_API_URL` in Replit Secrets/Environment
2. ✅ Click **Publish** → **Static Deployment**
3. ✅ Build command: `vite build`
4. ✅ Output directory: `dist/public`
5. ✅ Deploy!

Your frontend will be live at: `https://your-repl-name.your-username.repl.co`
