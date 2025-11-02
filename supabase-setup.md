# Supabase Setup Guide for MedStaff India

This guide will help you set up Supabase as the backend for your MedStaff India website.

## Prerequisites

- A Supabase account (sign up at https://supabase.com)
- Basic understanding of databases

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in the project details:
   - **Name**: medstaff-india (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to India (e.g., Singapore or Mumbai if available)
4. Click "Create new project" and wait for it to initialize

## Step 2: Create the Database Table

1. In your Supabase dashboard, go to the "SQL Editor" tab
2. Click "New Query"
3. Copy and paste the following SQL code:

```sql
-- Create contact_submissions table
CREATE TABLE contact_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    company TEXT,
    industry TEXT NOT NULL,
    staff_type TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
    notes TEXT
);

-- Create an index on created_at for faster queries
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);

-- Create an index on email for faster lookups
CREATE INDEX idx_contact_submissions_email ON contact_submissions(email);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow inserts from anyone (for the contact form)
CREATE POLICY "Allow public inserts" ON contact_submissions
    FOR INSERT
    TO anon
    WITH CHECK (true);

-- Create a policy to allow authenticated users to read all submissions
CREATE POLICY "Allow authenticated reads" ON contact_submissions
    FOR SELECT
    TO authenticated
    USING (true);

-- Create a policy to allow authenticated users to update submissions
CREATE POLICY "Allow authenticated updates" ON contact_submissions
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Optional: Create a view for recent submissions
CREATE VIEW recent_submissions AS
SELECT 
    id,
    name,
    email,
    phone,
    company,
    industry,
    staff_type,
    message,
    created_at,
    status
FROM contact_submissions
WHERE created_at > NOW() - INTERVAL '30 days'
ORDER BY created_at DESC;
```

4. Click "Run" to execute the query
5. You should see a success message

## Step 3: Get Your Supabase Credentials

1. Go to "Project Settings" (gear icon in the sidebar)
2. Click on "API" in the settings menu
3. You'll find two important values:
   - **Project URL**: This is your `SUPABASE_URL`
   - **anon public**: This is your `SUPABASE_ANON_KEY`
4. Copy these values

## Step 4: Configure Your Website

1. Open `script.js` in your project
2. Find these lines near the top of the file:

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

3. Replace `YOUR_SUPABASE_URL` with your Project URL
4. Replace `YOUR_SUPABASE_ANON_KEY` with your anon public key

Example:
```javascript
const SUPABASE_URL = 'https://xyzcompany.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

## Step 5: Add Supabase CDN to HTML (Already Included)

The HTML file already includes a dynamic loader for Supabase, but you can also add it directly:

Add this before the closing `</body>` tag in `index.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

## Step 6: Test Your Contact Form

1. Open your website in a browser
2. Fill out the contact form
3. Submit the form
4. Go to your Supabase dashboard → Table Editor → contact_submissions
5. You should see your submission there!

## Viewing Submissions

### Method 1: Using Supabase Dashboard

1. Go to your Supabase project
2. Click "Table Editor" in the sidebar
3. Select "contact_submissions"
4. View all submissions in a spreadsheet-like interface

### Method 2: Using SQL Editor

Run this query to see recent submissions:

```sql
SELECT 
    name,
    email,
    company,
    industry,
    staff_type,
    created_at
FROM contact_submissions
ORDER BY created_at DESC
LIMIT 20;
```

## Email Notifications (Optional)

To receive email notifications when someone submits the form:

### Option 1: Using Supabase Functions

1. Go to "Database" → "Webhooks" in your Supabase dashboard
2. Create a new webhook
3. Configure it to trigger on `contact_submissions` inserts
4. Use a service like SendGrid, Mailgun, or your own email API

### Option 2: Using Third-Party Service

You can use services like:
- **Zapier**: Connect Supabase to Gmail/Email
- **Make (formerly Integromat)**: Create automated workflows
- **n8n**: Self-hosted automation

### Example using Supabase Edge Function:

Create a new Edge Function in Supabase:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

serve(async (req) => {
  try {
    const { record } = await req.json()
    
    // Send email using your preferred email service
    // Example: SendGrid, Mailgun, AWS SES, etc.
    
    const emailData = {
      to: 'contact@medstaffindia.com',
      subject: `New Contact Form Submission from ${record.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${record.name}</p>
        <p><strong>Email:</strong> ${record.email}</p>
        <p><strong>Phone:</strong> ${record.phone}</p>
        <p><strong>Company:</strong> ${record.company}</p>
        <p><strong>Industry:</strong> ${record.industry}</p>
        <p><strong>Staff Type:</strong> ${record.staff_type}</p>
        <p><strong>Message:</strong> ${record.message}</p>
      `
    }
    
    // Send email here...
    
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
```

## Security Best Practices

1. **Never commit your credentials to Git**
   - Add `.env` files to `.gitignore`
   - Use environment variables in production

2. **Use Row Level Security (RLS)**
   - Already enabled in the setup above
   - Controls who can read/write data

3. **Rate Limiting**
   - Consider adding rate limiting to prevent spam
   - Can be done with Supabase Edge Functions

4. **Validate Data**
   - Form validation is already implemented in the frontend
   - Consider adding server-side validation

## Backup Your Data

1. Go to "Database" → "Backups" in Supabase
2. Enable automatic daily backups
3. You can also manually export data anytime

## Monitoring

1. Go to "Database" → "Logs" to see database activity
2. Monitor API usage in "Project Settings" → "Usage"
3. Set up alerts for high usage or errors

## Troubleshooting

### Form submissions not appearing in database?

1. Check browser console for errors
2. Verify your Supabase credentials are correct
3. Make sure RLS policies are properly set
4. Check that the table was created successfully

### Getting CORS errors?

1. Go to "Authentication" → "URL Configuration"
2. Add your website URL to the allowed URLs
3. For local development, add `http://localhost` and `http://127.0.0.1`

### Need help?

- Supabase Documentation: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- GitHub Issues: https://github.com/supabase/supabase/issues

## Next Steps

1. Set up email notifications
2. Create an admin dashboard to view submissions
3. Add analytics tracking
4. Implement additional features like job applications
5. Set up automated responses

---

**Note**: Keep your Supabase credentials secure and never share them publicly!


