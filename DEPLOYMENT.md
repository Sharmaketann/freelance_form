# Deployment Guide - Vercel

This guide will help you deploy your Project Briefing Form to Vercel in production.

## Prerequisites

- GitHub account
- Vercel account (free tier works perfectly)
- Gmail App Password ready (or other SMTP credentials)

## Step-by-Step Deployment

### 1. Push to GitHub

Make sure all your changes are committed and pushed to GitHub:

```bash
# Check what files will be committed (make sure .env is NOT in the list)
git status

# Add all files
git add .

# Commit your changes
git commit -m "Prepare for production deployment"

# Push to GitHub
git push origin main
```

**IMPORTANT**: Verify that your `.env` file is NOT pushed to GitHub. Only `.env.example` should be in the repository.

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com/) and sign in with GitHub
2. Click "Add New Project"
3. Import your repository: `Sharmaketann/freelance_form`
4. Vercel will auto-detect it's a Next.js project

### 3. Configure Environment Variables

Before deploying, add your environment variables in Vercel:

1. In the project setup screen, find "Environment Variables" section
2. Add the following variables one by one:

```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_SECURE = false
SMTP_USER = sharmaketann@gmail.com
SMTP_PASS = kokc gnmt zial odyd
SMTP_FROM = sharmaketann@gmail.com
RECIPIENT_EMAIL = skmanya957@gmail.com
```

**Note**: You can also add these after deployment in:
- Project Settings → Environment Variables

### 4. Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for the build to complete
3. Your form will be live at: `https://your-project-name.vercel.app`

### 5. Test Your Production Site

1. Visit your Vercel URL
2. Fill out the form with test data
3. Submit and verify:
   - You receive the email at `skmanya957@gmail.com`
   - The client receives a confirmation email
   - The thank you page appears

## Custom Domain (Optional)

To use your own domain (e.g., `forms.youragency.com`):

1. Go to Project Settings → Domains
2. Add your domain
3. Update your DNS records as shown by Vercel
4. Wait for DNS propagation (usually 5-30 minutes)

## Updating Your Production Site

Whenever you push changes to GitHub, Vercel will automatically:
- Detect the changes
- Build a new version
- Deploy to production (if build succeeds)

```bash
# Make changes to your code
# Then commit and push
git add .
git commit -m "Update form design"
git push origin main

# Vercel deploys automatically!
```

## Environment Variables Management

### Updating Environment Variables

1. Go to your Vercel project
2. Settings → Environment Variables
3. Edit or add new variables
4. **Redeploy** the project for changes to take effect:
   - Go to Deployments
   - Click "..." on the latest deployment
   - Click "Redeploy"

### Different Environments

Vercel supports three environments:
- **Production**: What users see
- **Preview**: Branch deployments
- **Development**: Local development

You can set different values for each environment if needed.

## Troubleshooting

### Emails Not Sending

1. Check Vercel deployment logs:
   - Go to Deployments
   - Click on the latest deployment
   - Check Runtime Logs

2. Verify environment variables:
   - Settings → Environment Variables
   - Make sure all 6 variables are set
   - Redeploy after making changes

3. Gmail App Password issues:
   - Regenerate the App Password in Google Account
   - Update `SMTP_PASS` in Vercel
   - Redeploy

### Build Failures

Check the build logs in Vercel:
- Usually caused by TypeScript errors
- Fix locally, test with `npm run build`
- Push to GitHub

### Form Not Loading

1. Check browser console for errors
2. Verify the build completed successfully in Vercel
3. Try a hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)

## Production Checklist

- [ ] `.env` file is NOT in GitHub
- [ ] `.env.example` is in GitHub with placeholder values
- [ ] All environment variables are set in Vercel
- [ ] Production build succeeds (`npm run build` works locally)
- [ ] Tested form submission in production
- [ ] Email sending works in production
- [ ] Confirmation emails are received

## Monitoring

Vercel provides built-in monitoring:

1. **Analytics**: Settings → Analytics (track form views)
2. **Logs**: Deployments → Select deployment → Runtime Logs
3. **Speed Insights**: Monitor performance

## Costs

- **Free tier includes**:
  - Unlimited deployments
  - Automatic HTTPS
  - Global CDN
  - 100GB bandwidth/month
  - Perfect for most agency forms

- **If you exceed free tier**: Vercel will notify you before charging

## Security Best Practices

1. ✅ Never commit `.env` to GitHub (already configured)
2. ✅ Rotate Gmail App Password regularly
3. ✅ Use environment variables for all secrets
4. ✅ Enable 2FA on your Vercel account
5. ✅ Review deployment logs regularly

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Review this guide
3. Consult [Vercel Documentation](https://vercel.com/docs)

## Quick Commands Reference

```bash
# Test production build locally
npm run build
npm start

# Deploy via Git
git add .
git commit -m "Your message"
git push origin main

# Install Vercel CLI (optional)
npm i -g vercel
vercel login
vercel
```

---

**Your form is now production-ready!** 🚀

After deployment, your form will be accessible at your Vercel URL, and all submissions will be emailed to `skmanya957@gmail.com`.
