# Deployment Guide - EAU 2025 Prostate Cancer Tool

This guide provides step-by-step instructions for deploying the EAU 2025 Prostate Cancer Management Tool to various platforms.

## 🚀 Quick Deployment Options

### Option 1: Netlify (Recommended - Easiest)

#### Method A: Drag & Drop (5 minutes)
1. **Build the project locally**
   ```bash
   npm run build
   ```

2. **Go to Netlify**
   - Visit [https://netlify.com](https://netlify.com)
   - Sign up/login with GitHub, GitLab, or email

3. **Deploy**
   - Drag the `dist` folder to the deployment area
   - Your site will be live instantly with a random URL
   - Optionally change the site name in settings

#### Method B: Git Integration (Recommended for updates)
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/prostate-cancer-app.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to Netlify dashboard
   - Click "New site from Git"
   - Choose GitHub and select your repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

3. **Automatic deployments**
   - Every push to main branch will trigger a new deployment
   - Preview deployments for pull requests

### Option 2: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/prostate-cancer-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**
   - Go to repository settings
   - Scroll to "Pages" section
   - Select "gh-pages" branch as source

### Option 3: Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Or use Vercel Dashboard**
   - Go to [https://vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel auto-detects Vite settings

## 🔧 Pre-Deployment Checklist

### 1. Test Locally
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Test all features:
# ✅ Patient information form
# ✅ Risk stratification calculator
# ✅ Life expectancy calculator
# ✅ PSA doubling time with charts
# ✅ Management recommendations
# ✅ CRPC, Recurrence, Metastatic sections
# ✅ PDF export functionality
# ✅ Case save/load/delete
# ✅ Theme switching
# ✅ Mobile responsiveness
```

### 2. Build and Test Production
```bash
# Create production build
npm run build

# Test production build locally
npx serve dist
# or
npx http-server dist
```

### 3. Verify Build Output
Check that `dist/` contains:
- `index.html`
- `assets/` folder with CSS and JS files
- All static assets

## 🌐 Platform-Specific Instructions

### Netlify Advanced Configuration

#### Custom Domain Setup
1. **Add custom domain**
   - Go to Site settings > Domain management
   - Add your domain (e.g., prostate-tool.yourdomain.com)

2. **DNS Configuration**
   ```
   Type: CNAME
   Name: prostate-tool (or subdomain)
   Value: your-site-name.netlify.app
   ```

3. **SSL Certificate**
   - Automatically provided by Netlify
   - Force HTTPS in site settings

#### Environment Variables
```bash
# In Netlify dashboard > Site settings > Environment variables
VITE_APP_TITLE=EAU 2025 Prostate Cancer Tool
VITE_APP_VERSION=1.0.0
NODE_VERSION=18
```

#### Form Handling (Optional)
If you add feedback forms:
```html
<form name="feedback" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="feedback" />
  <!-- form fields -->
</form>
```

### GitHub Pages Configuration

#### Custom Domain
1. **Add CNAME file**
   ```bash
   echo "your-domain.com" > public/CNAME
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://your-domain.com"
   }
   ```

#### Base Path for Subdirectory
If deploying to `username.github.io/repo-name`:
```javascript
// vite.config.js
export default {
  base: '/prostate-cancer-app/'
}
```

### Vercel Configuration

#### Custom Domain
1. **Add domain in Vercel dashboard**
2. **Update DNS records**
   ```
   Type: CNAME
   Name: @
   Value: cname.vercel-dns.com
   ```

#### Environment Variables
```bash
# In Vercel dashboard > Settings > Environment Variables
VITE_APP_TITLE=EAU 2025 Prostate Cancer Tool
VITE_APP_VERSION=1.0.0
```

## 🔒 Security Considerations

### Content Security Policy
Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  font-src 'self' data:;
">
```

### HTTPS Enforcement
All platforms provide automatic HTTPS. Ensure:
- Force HTTPS redirects are enabled
- Mixed content warnings are resolved
- All external resources use HTTPS

## 📊 Performance Optimization

### Build Optimization
```javascript
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-select'],
          charts: ['chart.js', 'react-chartjs-2']
        }
      }
    }
  }
}
```

### CDN Configuration
For better performance:
1. **Enable Netlify CDN** (automatic)
2. **Use Vercel Edge Network** (automatic)
3. **Configure GitHub Pages with Cloudflare** (manual)

## 🚨 Troubleshooting

### Common Issues

#### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### Routing Issues (404 on refresh)
- Ensure SPA redirects are configured
- Check `netlify.toml` redirect rules
- Verify `_redirects` file for other platforms

#### Large Bundle Size
```bash
# Analyze bundle
npm install --save-dev vite-bundle-analyzer
npx vite-bundle-analyzer
```

#### Memory Issues During Build
```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Platform-Specific Issues

#### Netlify
- Check build logs in dashboard
- Verify Node.js version in `netlify.toml`
- Ensure all dependencies are in `package.json`

#### GitHub Pages
- Check Actions tab for build status
- Verify `gh-pages` branch exists
- Ensure repository is public (for free accounts)

#### Vercel
- Check deployment logs
- Verify build command and output directory
- Check function limits for serverless features

## 📈 Monitoring and Analytics

### Add Analytics (Optional)
```javascript
// Add to index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Performance Monitoring
- Use Lighthouse for performance audits
- Monitor Core Web Vitals
- Set up uptime monitoring

## 🔄 Continuous Deployment

### GitHub Actions (Optional)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Netlify
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=dist
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## ✅ Post-Deployment Verification

### Functional Testing
1. **Load the application**
2. **Test all calculators**
3. **Verify PDF export**
4. **Test case management**
5. **Check mobile responsiveness**
6. **Verify theme switching**

### Performance Testing
```bash
# Lighthouse CLI
npm install -g lighthouse
lighthouse https://your-deployed-site.com --view
```

### Security Testing
- Check SSL certificate
- Verify HTTPS redirects
- Test for mixed content warnings
- Validate CSP headers

---

## 🎉 Success!

Your EAU 2025 Prostate Cancer Management Tool is now deployed and ready to help clinicians make evidence-based decisions!

**Next Steps:**
1. Share the URL with your team
2. Gather user feedback
3. Monitor usage and performance
4. Plan future updates based on new guidelines

**Support:**
- Create GitHub issues for bugs
- Submit feature requests
- Contribute improvements via pull requests

