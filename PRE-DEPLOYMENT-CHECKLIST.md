# Pre-Deployment Checklist

Use this checklist before deploying to ensure everything is ready for production.

## Security Checks

- [ ] ✅ `.env` file is in `.gitignore`
- [ ] ✅ `.env.example` contains NO real credentials
- [ ] ✅ Gmail App Password is valid and working
- [ ] ✅ No sensitive data in source code

## Code Quality

- [ ] ✅ Production build succeeds (`npm run build`)
- [ ] ✅ No TypeScript errors
- [ ] ✅ All dependencies installed
- [ ] ✅ Email functionality tested locally

## Git Repository

- [ ] All changes committed
- [ ] `.env` is NOT in the repository
- [ ] `.env.example` IS in the repository
- [ ] Pushed to GitHub: `https://github.com/Sharmaketann/freelance_form.git`

## Vercel Setup

- [ ] Vercel account created and logged in
- [ ] Repository imported to Vercel
- [ ] Environment variables added:
  - [ ] `SMTP_HOST = smtp.gmail.com`
  - [ ] `SMTP_PORT = 587`
  - [ ] `SMTP_SECURE = false`
  - [ ] `SMTP_USER = sharmaketann@gmail.com`
  - [ ] `SMTP_PASS = kokc gnmt zial odyd`
  - [ ] `SMTP_FROM = sharmaketann@gmail.com`
  - [ ] `RECIPIENT_EMAIL = skmanya957@gmail.com`

## Testing

After deployment:
- [ ] Visit your Vercel URL
- [ ] Fill out the form completely
- [ ] Submit the form
- [ ] Verify email received at `skmanya957@gmail.com`
- [ ] Verify client confirmation email received
- [ ] Test on mobile device
- [ ] Test on different browsers (Chrome, Firefox, Safari)

## Ready to Deploy! 🚀

Once all items are checked, you're ready to deploy to Vercel.

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.
