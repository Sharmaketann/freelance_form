# Quick Deploy to Vercel - 5 Minutes

Follow these steps to deploy your form in under 5 minutes.

## Step 1: Push to GitHub (1 minute)

```bash
# Make sure you're in the project directory
cd /Library/Project/workForm/project-briefing-form

# Check status (verify .env is NOT listed)
git status

# Add and commit all files
git add .
git commit -m "Ready for production deployment"

# Push to GitHub
git push origin main
```

## Step 2: Deploy on Vercel (3 minutes)

1. **Go to Vercel**: [vercel.com](https://vercel.com/)
2. **Sign in** with GitHub
3. **Import Project**: Click "Add New Project"
4. **Select Repository**: `Sharmaketann/freelance_form`
5. **Add Environment Variables**: Click "Environment Variables" and add these:

```
SMTP_HOST          → smtp.gmail.com
SMTP_PORT          → 587
SMTP_SECURE        → false
SMTP_USER          → sharmaketann@gmail.com
SMTP_PASS          → kokc gnmt zial odyd
SMTP_FROM          → sharmaketann@gmail.com
RECIPIENT_EMAIL    → skmanya957@gmail.com
```

6. **Click Deploy** 🚀

## Step 3: Test (1 minute)

1. Wait for deployment to finish (2-3 minutes)
2. Click "Visit" to open your live form
3. Submit a test form
4. Check email at `skmanya957@gmail.com`

## Done! 🎉

Your form is now live and accepting submissions!

**Your Vercel URL**: `https://your-project-name.vercel.app`

---

## Future Updates

Every time you push to GitHub, Vercel automatically deploys:

```bash
# Make changes
# Then push
git add .
git commit -m "Updated design"
git push origin main
# Vercel deploys automatically!
```

---

## Need Help?

- Full guide: [DEPLOYMENT.md](DEPLOYMENT.md)
- Checklist: [PRE-DEPLOYMENT-CHECKLIST.md](PRE-DEPLOYMENT-CHECKLIST.md)
- Main docs: [README.md](README.md)
