# Quick Setup Guide

Follow these steps to get your form up and running:

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Email

1. Copy the environment variables file:
```bash
cp .env.example .env
```

2. Open `.env` and fill in your email credentials:

### For Gmail (Most Common):

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=youremail@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM=youremail@gmail.com
RECIPIENT_EMAIL=where-you-want-submissions@example.com
```

**Important for Gmail users:**
- You MUST use an "App Password", not your regular Gmail password
- Enable 2FA first: https://myaccount.google.com/security
- Then create App Password: https://myaccount.google.com/apppasswords
- Select "Mail" and your device, copy the 16-character password

### For Other Email Providers:

**Outlook/Hotmail:**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

**SendGrid:**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
```

## Step 3: Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Step 4: Test the Form

1. Fill out at least the required fields (marked with *)
2. Navigate through all sections
3. Submit the form
4. Check your RECIPIENT_EMAIL inbox

## Step 5: Customize (Optional)

### Change Colors
Edit `components/MultiStepForm.tsx`:
- Line 142: Progress bar color
- Line 232: Button colors

### Add/Remove Questions
Edit `config/formSections.ts`:
- Add new fields to existing sections
- Create new sections
- Mark fields as `required: true`

### Customize Email Template
Edit `app/api/submit-form/route.ts`:
- Change email subject line (line 26)
- Modify email HTML template (line 266+)

## Deployment

### Vercel (Easiest - Recommended):

1. Push to GitHub
2. Go to https://vercel.com/
3. Click "Import Project"
4. Select your repository
5. Add environment variables from your `.env` file
6. Click "Deploy"

Done! Your form is now live.

### Other Platforms:

**Netlify:**
1. `npm run build`
2. Deploy the `.next` folder
3. Add environment variables in dashboard

## Troubleshooting

**Email not working?**
- Double-check your `.env` credentials
- For Gmail, verify you're using App Password
- Check console for errors: Press F12 → Console tab

**Form not submitting?**
- Fill all required fields (marked with *)
- Check browser console (F12)
- Check Network tab to see API call

**Need Help?**
- Check the full README.md for detailed documentation
- Look at the console for error messages
- Make sure Node.js 18+ is installed

## Quick Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check for code issues
```

That's it! You're all set up.
