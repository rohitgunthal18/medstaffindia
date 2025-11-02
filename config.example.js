// ============================================
// Configuration Template
// ============================================
// 
// INSTRUCTIONS:
// 1. Copy this file and rename it to 'config.js'
// 2. Fill in your actual Supabase credentials
// 3. Make sure config.js is in .gitignore
// 4. Never commit your actual credentials to version control
//
// ============================================

const config = {
    // Supabase Configuration
    supabase: {
        url: 'YOUR_SUPABASE_PROJECT_URL',
        // Example: 'https://xyzcompany.supabase.co'
        
        anonKey: 'YOUR_SUPABASE_ANON_KEY',
        // Example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
    },

    // Site Configuration
    site: {
        name: 'MedStaff India',
        email: 'contact@medstaffindia.com',
        phone: '+91 123 456 7890',
        address: 'Mumbai, Maharashtra, India',
    },

    // Social Media Links (optional)
    social: {
        linkedin: 'https://linkedin.com/company/medstaffindia',
        twitter: 'https://twitter.com/medstaffindia',
        facebook: 'https://facebook.com/medstaffindia',
        instagram: 'https://instagram.com/medstaffindia',
    },

    // Analytics (optional)
    analytics: {
        googleAnalyticsId: 'G-XXXXXXXXXX', // Your Google Analytics ID
    },

    // Feature Flags
    features: {
        enableContactForm: true,
        enableNewsletter: false,
        enableLiveChat: false,
    }
};

// Export for use in other files (if using modules)
// export default config;

// Or for script tags (traditional approach)
window.siteConfig = config;


