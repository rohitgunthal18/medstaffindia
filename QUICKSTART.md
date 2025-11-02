# 🚀 Quick Start Guide - MedStaff India

Get your website up and running in **5 minutes**!

## ⚡ Super Quick Start (No Setup)

1. **Download the files**
2. **Open `index.html` in your browser**
3. **Done!** Your website is viewable locally

The contact form will work in demo mode (logs to console) without any setup.

---

## 🎯 Full Setup (10 minutes)

### Step 1: Get Your Files (1 min)

```bash
# If you have the files, just navigate to the directory
cd medstaffindia

# Or download/clone the repository
```

### Step 2: View Locally (1 min)

**Option A: Double-click `index.html`**
- Just open the file in your browser

**Option B: Use a local server (recommended)**

```bash
# Python 3
python -m http.server 8000

# Or Node.js
npx http-server -p 8000
```

Visit: `http://localhost:8000`

### Step 3: Setup Supabase (5 mins)

1. **Create account**: Go to https://supabase.com
2. **New project**: Click "New Project"
3. **Run SQL**: Copy SQL from `supabase-setup.md` → Paste in SQL Editor → Run
4. **Get credentials**: Project Settings → API → Copy URL & anon key
5. **Update code**: Open `script.js` → Replace these lines:

```javascript
// Around line 90-91
const SUPABASE_URL = 'your-project.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGci...your-key';
```

6. **Test form**: Fill out contact form → Check Supabase dashboard

### Step 4: Customize (3 mins)

**Edit `index.html`:**
```html
<!-- Change company name, phone, email -->
<a href="tel:+911234567890">+91 123 456 7890</a>
<a href="mailto:contact@medstaffindia.com">contact@medstaffindia.com</a>
```

**Edit `styles.css` (colors):**
```css
:root {
    --primary-color: #0066CC;  /* Your brand color */
}
```

### Step 5: Deploy (2 mins)

**Easiest: Netlify Drag & Drop**
1. Go to https://app.netlify.com/drop
2. Drag your folder
3. Live in seconds! 🎉

---

## 📋 Checklist

### Before Launch
- [ ] Supabase configured and tested
- [ ] Contact information updated
- [ ] Colors customized (optional)
- [ ] Tested on mobile
- [ ] Contact form working

### After Launch
- [ ] Custom domain configured
- [ ] SSL/HTTPS enabled
- [ ] Submit to Google Search Console
- [ ] Setup Google Analytics (optional)
- [ ] Test everything live

---

## 🎨 Quick Customization Guide

### Change Colors

```css
/* In styles.css, change these: */
--primary-color: #0066CC;      /* Main blue */
--secondary-color: #00B894;    /* Green accent */
```

### Change Fonts

```css
/* In styles.css: */
--font-primary: 'Inter', sans-serif;
--font-heading: 'Poppins', sans-serif;
```

### Add Your Logo

```html
<!-- In index.html, replace the logo SVG: -->
<div class="logo">
    <img src="your-logo.png" alt="MedStaff India" height="40">
    <span class="logo-text">MedStaff<span class="logo-highlight">India</span></span>
</div>
```

### Change Contact Info

Search and replace in `index.html`:
- `+91 123 456 7890` → Your phone
- `contact@medstaffindia.com` → Your email
- `Mumbai, Maharashtra, India` → Your address

---

## 🛠️ Common Tasks

### Test Contact Form

1. Fill out the form
2. Submit
3. Check browser console (F12) for demo mode
4. Or check Supabase → Table Editor → contact_submissions

### View on Mobile

**Option 1: Real device**
- Deploy to Netlify
- Visit on your phone

**Option 2: Browser DevTools**
- Press F12
- Click device icon
- Select mobile device

### Update Content

Just edit `index.html`:
- Services section (lines ~200-400)
- Testimonials (lines ~600-700)
- Industries (lines ~450-550)

---

## 🚨 Troubleshooting

### Form not submitting?

**Check these:**
1. ✅ Supabase URL correct?
2. ✅ Supabase key correct?
3. ✅ Table created in Supabase?
4. ✅ Browser console errors?

**Quick fix:** Form works in demo mode without Supabase

### Site not loading?

1. ✅ All files in same folder?
2. ✅ Using local server (not just file://)?
3. ✅ Check browser console for errors

### Mobile menu not working?

- ✅ Clear browser cache
- ✅ Check if JavaScript is enabled
- ✅ Try different browser

---

## 📱 Mobile Testing Checklist

- [ ] Navigation menu works
- [ ] All sections visible
- [ ] Contact form usable
- [ ] Buttons tappable (not too small)
- [ ] Text readable (not too small)
- [ ] No horizontal scroll

---

## 🎓 Learn More

- **Full documentation**: See [README.md](README.md)
- **Deployment guide**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Supabase setup**: See [supabase-setup.md](supabase-setup.md)
- **Contributing**: See [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 💡 Pro Tips

1. **Test locally first**: Always test changes before deploying
2. **Use Git**: Version control saves headaches
3. **Backup regularly**: Keep copies of your customizations
4. **Mobile first**: Always test on mobile
5. **Keep it simple**: Don't overcomplicate

---

## 🎉 You're All Set!

Your professional medical staffing website is ready to go!

### Next Steps:

1. **Customize** the content
2. **Test** everything
3. **Deploy** to Netlify/Vercel
4. **Share** with your team
5. **Get** your first client! 🚀

---

## 💬 Need Help?

- 📖 Read the [README.md](README.md)
- 🐛 Found a bug? Open an issue
- 💡 Have questions? Email: contact@medstaffindia.com
- ⭐ Like the project? Give it a star!

---

**Happy building! 🎨**


