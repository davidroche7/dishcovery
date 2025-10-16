# 🚀 Dishcovery Deployment Guide

This guide covers deploying Dishcovery to production on various platforms.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- ✅ All changes committed to git
- ✅ Production build tested locally (`npm run build` && `npm run preview`)
- ✅ Environment variables configured
- ✅ Tests passing (`npm test`)
- ✅ Updated README.md and documentation

---

## 🎯 Recommended Platform: Vercel

Vercel is the recommended deployment platform for Vite + React applications.

### Why Vercel?
- ✅ Zero-config deployment for Vite projects
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Git integration (auto-deploy on push)
- ✅ Free tier available
- ✅ Excellent performance

### Deployment Steps

#### 1. Create Vercel Account
1. Visit [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended)

#### 2. Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

#### 3. Deploy via CLI
```bash
# From project root
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name: dishcovery
# - In which directory is your code? ./
# - Override settings? No
```

#### 4. Deploy via GitHub (Recommended)
1. Push your code to GitHub:
   ```bash
   git push origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. Click "Deploy"

#### 5. Configure Custom Domain (Optional)
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Environment Variables
If you add backend services later:
1. Go to Project Settings → Environment Variables
2. Add variables (e.g., `VITE_API_URL`, `VITE_SUPABASE_KEY`)
3. Redeploy

---

## 🌐 Alternative: Netlify

### Deployment Steps

#### 1. Create Netlify Account
1. Visit [netlify.com](https://netlify.com)
2. Sign up with GitHub

#### 2. Deploy via Drag & Drop
```bash
# Build locally
npm run build

# Drag the `dist` folder to Netlify's deploy area
```

#### 3. Deploy via GitHub (Recommended)
1. Push code to GitHub
2. Go to [app.netlify.com/start](https://app.netlify.com/start)
3. Connect your repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"

#### 4. Configure Redirects
Create `public/_redirects`:
```
/* /index.html 200
```

This ensures React Router works correctly on Netlify.

---

## 📦 Alternative: GitHub Pages

### Deployment Steps

#### 1. Install gh-pages
```bash
npm install --save-dev gh-pages
```

#### 2. Update package.json
Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/dishcovery",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### 3. Update vite.config.ts
```typescript
export default defineConfig({
  base: '/dishcovery/', // Your repo name
  // ... rest of config
})
```

#### 4. Deploy
```bash
npm run deploy
```

#### 5. Configure GitHub Pages
1. Go to repository Settings → Pages
2. Source: `gh-pages` branch
3. Wait for deployment (~1-2 minutes)

---

## 🖥️ Alternative: Custom Server (VPS/AWS/DigitalOcean)

### Prerequisites
- Node.js 18+ installed on server
- Nginx or Apache configured
- Domain with DNS configured

### Deployment Steps

#### 1. Build Production Bundle
```bash
npm run build
```

#### 2. Transfer Files
```bash
# Using rsync
rsync -avz dist/ user@yourserver.com:/var/www/dishcovery/

# Or using scp
scp -r dist/* user@yourserver.com:/var/www/dishcovery/
```

#### 3. Configure Nginx
Create `/etc/nginx/sites-available/dishcovery`:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    root /var/www/dishcovery;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

#### 4. Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/dishcovery /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 5. Configure HTTPS with Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔧 Build Optimization

### 1. Analyze Bundle Size
```bash
npm run build -- --mode production

# Install bundle analyzer
npm install --save-dev rollup-plugin-visualizer

# Add to vite.config.ts
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({ filename: 'stats.html' })
  ]
})
```

### 2. Enable Compression
Vite automatically minifies. For further optimization:

**vite.config.ts:**
```typescript
export default defineConfig({
  build: {
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'map-vendor': ['react-simple-maps', 'd3-geo'],
        }
      }
    }
  }
})
```

---

## 🌍 CDN Configuration

### Cloudflare (Free CDN + DDoS Protection)

#### 1. Sign up at [cloudflare.com](https://cloudflare.com)

#### 2. Add your domain
Follow Cloudflare's DNS setup instructions

#### 3. Configure Cache Rules
- Cache static assets (.js, .css, images): 1 year
- Cache HTML: 1 hour
- Enable Auto Minify (JS, CSS, HTML)
- Enable Brotli compression

#### 4. Configure Security
- Enable "Always Use HTTPS"
- Set Security Level: Medium
- Enable Bot Fight Mode

---

## 📊 Performance Monitoring

### 1. Google Lighthouse
```bash
# After deployment, run:
npx lighthouse https://yourdomain.com --view
```

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

### 2. Web Vitals Monitoring
Add to your app (optional):
```bash
npm install web-vitals
```

**src/main.tsx:**
```typescript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

---

## 🔒 Security Headers

### Vercel/Netlify
Create `vercel.json` or `netlify.toml`:

**vercel.json:**
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

---

## 🚨 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist .vite
npm install
npm run build
```

### Routes Don't Work After Deploy
**Problem**: React Router routes return 404

**Solution**: Configure server to serve `index.html` for all routes
- **Vercel**: Automatic
- **Netlify**: Add `_redirects` file (see above)
- **Nginx**: Use `try_files` directive (see above)

### Assets Not Loading
**Problem**: 404s for CSS/JS files

**Solution**: Check `base` in `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/', // For root domain
  // base: '/dishcovery/', // For subdirectory
})
```

### Large Bundle Size
**Problem**: Initial load is slow

**Solution**:
1. Analyze bundle with visualizer
2. Implement code splitting
3. Lazy load routes:
```typescript
const CountryPage = lazy(() => import('./pages/CountryPage'));
```

---

## ✅ Post-Deployment Checklist

After deploying:

- [ ] Test all routes work correctly
- [ ] Verify map loads and is interactive
- [ ] Check "Surprise Me" button functionality
- [ ] Test country pages display correctly
- [ ] Verify responsive design on mobile
- [ ] Run Lighthouse performance audit
- [ ] Check browser console for errors
- [ ] Test login/signup flows (if applicable)
- [ ] Verify assets load from CDN
- [ ] Test on multiple browsers (Chrome, Firefox, Safari)
- [ ] Share with test users for feedback

---

## 🎉 You're Live!

Congratulations! Your Dishcovery app is now live.

### Share Your Success
- Share on social media
- Add to your portfolio
- Submit to directories (Product Hunt, Hacker News)

### Next Steps
- Monitor analytics
- Gather user feedback
- Plan feature updates
- Consider backend integration

---

**Questions or issues?** Open an issue on GitHub or check the [main README](./README.md).
