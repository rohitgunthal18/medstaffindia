# Deployment Guide for MedStaff India

This guide covers various methods to deploy your MedStaff India website to production.

## Pre-Deployment Checklist

Before deploying, make sure you have:

- [ ] Configured Supabase credentials in `script.js`
- [ ] Tested the contact form
- [ ] Customized content (text, images, contact info)
- [ ] Tested on multiple browsers
- [ ] Tested on mobile devices
- [ ] Updated `sitemap.xml` with your actual domain
- [ ] Optimized images (if any added)
- [ ] Removed any debug code or console.logs (optional)

## Deployment Options

### 1. Netlify (Recommended - Easiest)

Netlify offers free hosting with HTTPS, custom domains, and continuous deployment.

#### Method A: Drag & Drop

1. Go to https://app.netlify.com/drop
2. Drag your project folder onto the page
3. Your site is live! (You'll get a random URL like `https://random-name-123.netlify.app`)

#### Method B: GitHub Integration

1. Push your code to GitHub
2. Sign in to Netlify (https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Click "Deploy site"
6. Netlify will automatically deploy on every push

#### Custom Domain on Netlify

1. Go to "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Enter your domain (e.g., medstaffindia.com)
4. Follow the DNS configuration instructions
5. SSL certificate will be automatically provisioned

**Netlify Configuration** (optional - create `netlify.toml`):

```toml
[build]
  publish = "."
  
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

### 2. Vercel

Vercel is great for frontend projects with automatic HTTPS and global CDN.

#### Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts (first time setup)

4. Your site is live!

#### Using Vercel Website

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Click "Deploy"

**Custom Domain on Vercel:**
1. Go to project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Configure DNS as instructed

---

### 3. GitHub Pages

Free hosting directly from your GitHub repository.

#### Setup Steps

1. Push your code to GitHub

2. Create a `.nojekyll` file in the root:
```bash
touch .nojekyll
```

3. Go to repository Settings → Pages

4. Under "Source", select:
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`

5. Click "Save"

6. Your site will be live at `https://username.github.io/medstaffindia`

#### Custom Domain on GitHub Pages

1. In repository settings → Pages
2. Enter your custom domain
3. Check "Enforce HTTPS"
4. Add a `CNAME` file with your domain:
```
medstaffindia.com
```
5. Configure DNS:
   - Type: A
   - Name: @
   - Value: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   
   For www subdomain:
   - Type: CNAME
   - Name: www
   - Value: username.github.io

---

### 4. Cloudflare Pages

Fast and free with automatic HTTPS and DDoS protection.

1. Push code to GitHub/GitLab
2. Go to https://pages.cloudflare.com
3. Sign in and create a new project
4. Connect your repository
5. Configure build settings:
   - Build command: (leave empty)
   - Build output directory: (leave empty or use `/`)
6. Click "Deploy"

**Benefits:**
- Built-in CDN
- Unlimited bandwidth
- DDoS protection
- Analytics

---

### 5. Traditional Web Hosting (cPanel)

If you have traditional shared hosting (Bluehost, HostGator, GoDaddy, etc.):

#### Using FTP

1. **Get FTP credentials** from your hosting provider

2. **Use an FTP client** (FileZilla, Cyberduck):
   - Host: ftp.yourdomain.com
   - Username: your-username
   - Password: your-password
   - Port: 21

3. **Upload files** to `public_html` or `www` directory:
   ```
   public_html/
   ├── index.html
   ├── styles.css
   ├── script.js
   ├── robots.txt
   └── sitemap.xml
   ```

4. Your site is live at your domain!

#### Using cPanel File Manager

1. Log into cPanel
2. Open "File Manager"
3. Navigate to `public_html`
4. Upload all your files
5. Done!

---

### 6. AWS S3 + CloudFront

For scalable, enterprise-grade hosting.

#### Setup S3 Static Website

1. **Create S3 bucket**:
   - Name it after your domain: `medstaffindia.com`
   - Region: Choose closest to your users

2. **Enable static website hosting**:
   - Properties → Static website hosting → Enable
   - Index document: `index.html`
   - Error document: `index.html`

3. **Upload files** to the bucket

4. **Set bucket policy** (make public):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::medstaffindia.com/*"
    }
  ]
}
```

5. **Setup CloudFront** (CDN):
   - Create distribution
   - Origin: Your S3 bucket
   - Viewer protocol: Redirect HTTP to HTTPS
   - Price class: Use all edge locations
   - Alternate domain names: medstaffindia.com
   - SSL certificate: Request from ACM

6. **Configure DNS**:
   - Type: CNAME
   - Name: www
   - Value: your-cloudfront-url.cloudfront.net

---

### 7. Firebase Hosting

Google's hosting solution with free SSL and CDN.

1. **Install Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Login to Firebase**:
```bash
firebase login
```

3. **Initialize project**:
```bash
firebase init hosting
```

4. **Configure**:
   - Public directory: `.` (current directory)
   - Single-page app: No
   - Overwrite index.html: No

5. **Deploy**:
```bash
firebase deploy
```

---

## Post-Deployment Tasks

### 1. Test Your Website

- [ ] Visit your live URL
- [ ] Test all navigation links
- [ ] Submit the contact form
- [ ] Check Supabase for form submission
- [ ] Test on mobile devices
- [ ] Check browser console for errors

### 2. Configure SSL/HTTPS

Most platforms provide free SSL automatically. If not:
- Use Let's Encrypt (free)
- Or purchase SSL certificate from hosting provider

### 3. Setup Domain Email

Configure professional email addresses:
- contact@medstaffindia.com
- info@medstaffindia.com
- support@medstaffindia.com

Options:
- Google Workspace (paid)
- Zoho Mail (free tier available)
- Your hosting provider's email

### 4. Submit to Search Engines

**Google Search Console:**
1. Go to https://search.google.com/search-console
2. Add your property (website)
3. Verify ownership
4. Submit sitemap.xml

**Bing Webmaster Tools:**
1. Go to https://www.bing.com/webmasters
2. Add site
3. Verify ownership
4. Submit sitemap

### 5. Setup Analytics

**Google Analytics:**
1. Create account at https://analytics.google.com
2. Get tracking ID
3. Add to your website (see README.md)

**Alternative: Plausible Analytics (privacy-friendly)**
- https://plausible.io

### 6. Setup Monitoring

**Uptime Monitoring:**
- UptimeRobot (free): https://uptimerobot.com
- Pingdom
- StatusCake

**Performance Monitoring:**
- Google PageSpeed Insights
- GTmetrix
- WebPageTest

### 7. Backup Strategy

Regular backups:
1. GitHub repository (code backup)
2. Supabase automatic backups (database)
3. Weekly manual exports

### 8. Security Measures

- [ ] Enable HTTPS
- [ ] Add security headers (CSP, X-Frame-Options)
- [ ] Regular Supabase security reviews
- [ ] Keep dependencies updated
- [ ] Monitor for vulnerabilities

---

## Domain Configuration

### DNS Records (Generic)

For `medstaffindia.com`:

```
Type    Name    Value                           TTL
A       @       [Your hosting IP]               3600
CNAME   www     medstaffindia.com              3600
TXT     @       "v=spf1 include:_spf... ~all"  3600
```

For Netlify/Vercel/Cloudflare:
```
Type    Name    Value                           TTL
CNAME   @       [your-site.netlify.app]        3600
CNAME   www     [your-site.netlify.app]        3600
```

### Popular Domain Registrars

- GoDaddy: https://godaddy.com
- Namecheap: https://namecheap.com
- Google Domains: https://domains.google
- Cloudflare: https://cloudflare.com

---

## Troubleshooting

### Site not loading after deployment

1. Check DNS propagation: https://dnschecker.org
2. Clear browser cache
3. Wait 24-48 hours for DNS propagation
4. Check hosting provider status

### Contact form not working

1. Verify Supabase credentials
2. Check browser console for errors
3. Verify CORS settings in Supabase
4. Test database connection

### SSL certificate issues

1. Wait for automatic provisioning (can take 24 hours)
2. Check domain DNS configuration
3. Force SSL renewal in hosting dashboard

---

## Cost Estimation

### Free Tier (Perfect for starting)
- **Hosting**: Netlify/Vercel/GitHub Pages (Free)
- **Backend**: Supabase (Free - up to 500MB database)
- **Domain**: $10-15/year
- **Total**: ~$15/year

### Professional Tier
- **Hosting**: Netlify Pro ($19/month)
- **Backend**: Supabase Pro ($25/month)
- **Domain**: $15/year
- **Email**: Google Workspace ($6/month)
- **Total**: ~$600/year

### Enterprise Tier
- **Hosting**: AWS CloudFront + S3 ($50-200/month)
- **Backend**: Supabase Pro or custom ($100-500/month)
- **Domain**: $15/year
- **Email**: Google Workspace Business ($12/month)
- **Total**: ~$2000-8000/year

---

## Support

Need help with deployment?

- Check the [README.md](README.md) for basic setup
- Review [supabase-setup.md](supabase-setup.md) for backend config
- Open an issue on GitHub
- Contact: contact@medstaffindia.com

---

**Good luck with your deployment! 🚀**


