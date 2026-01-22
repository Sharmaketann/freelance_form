# Project Briefing Form - Typeform Style

A beautiful, interactive multi-step form built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Perfect for digital agencies to collect detailed project information from clients.

## Features

- **Typeform-style UX**: One question at a time with smooth animations
- **11 Comprehensive Sections**: From client info to legal compliance
- **Beautiful Animations**: Smooth transitions using Framer Motion
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Email Notifications**: Automatic email to you and confirmation to client
- **Progress Tracking**: Visual progress bar and step counter
- **Form Validation**: Required field validation before proceeding
- **Professional Design**: Modern gradient backgrounds and clean typography

## Sections Included

1. **Client Information** - Company details, contact info, industry
2. **Project Overview** - Objectives, target audience, business impact
3. **Scope of Work** - Deliverables, tech stack, services required
4. **Timeline & Milestones** - Start date, deadline, MVP definition
5. **Resources & Collaboration** - Team structure, tools, communication
6. **Constraints & Dependencies** - Budget, technical limitations
7. **Quality & Standards** - Testing, documentation requirements
8. **Post-Launch Considerations** - Maintenance, future enhancements
9. **Risk Management** - Known risks, success metrics, KPIs
10. **Legal & Compliance** - IP ownership, regulations, NDAs
11. **Additional Information** - References, concerns, success definition

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An email account for sending notifications (Gmail, Outlook, SendGrid, etc.)

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd project-briefing-form
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file by copying the example:
   ```bash
   cp .env.example .env
   ```

5. Configure your email settings in `.env`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   SMTP_FROM=your-email@gmail.com
   RECIPIENT_EMAIL=your-agency-email@example.com
   ```

### Email Setup Guide

#### Using Gmail

1. Enable 2-factor authentication on your Google account
2. Generate an "App Password":
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Select "Mail" and your device
   - Copy the 16-character password
3. Use this app password as `SMTP_PASS` in your `.env` file

#### Using Outlook/Hotmail

```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

#### Using SendGrid

1. Sign up at [SendGrid](https://sendgrid.com/)
2. Create an API key
3. Use these settings:
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Import your repository
4. Add environment variables in the Vercel dashboard
5. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder
3. Add environment variables in Netlify dashboard

## Customization

### Changing Colors

Edit the colors in [components/MultiStepForm.tsx](components/MultiStepForm.tsx):
- Progress bar: `from-blue-500 to-purple-500`
- Buttons: `bg-blue-600 hover:bg-blue-700`
- Background: `bg-gradient-to-br from-gray-900 via-gray-800 to-black`

### Adding/Removing Questions

Edit [config/formSections.ts](config/formSections.ts) to:
- Add new questions to existing sections
- Remove questions
- Create new sections
- Change field types (text, textarea, select, radio, checkbox)

### Customizing Email Template

Edit the email template in [app/api/submit-form/route.ts](app/api/submit-form/route.ts) in the `formatFormData` and `formatSection` functions.

### Changing Required Fields

In [config/formSections.ts](config/formSections.ts), set `required: true` on any field to make it mandatory.

## File Structure

```
project-briefing-form/
├── app/
│   ├── api/
│   │   └── submit-form/
│   │       └── route.ts          # Email sending API
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   └── MultiStepForm.tsx         # Main form component
├── config/
│   └── formSections.ts           # Form questions and structure
├── types/
│   └── form.ts                   # TypeScript types
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Email**: Nodemailer
- **Form Handling**: React Hooks

## Features in Detail

### Multi-step Navigation
- Smooth slide animations between steps
- Previous/Next navigation
- Progress bar showing completion percentage
- Step counter

### Form Validation
- Required field validation
- Email format validation
- Prevents navigation to next step if required fields are empty
- Clear error messages

### Responsive Design
- Mobile-first approach
- Touch-friendly on tablets and phones
- Adapts to all screen sizes

### Email Features
- Sends detailed submission to agency
- Sends confirmation email to client
- Professional HTML email template
- Organized by sections for easy reading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Email not sending

1. Check your `.env` file has correct credentials
2. For Gmail, make sure you're using an App Password, not your regular password
3. Check if your email provider requires "Less secure app access"
4. Check the console for error messages

### Form not submitting

1. Check browser console for errors
2. Make sure all required fields in the first section (Client Information) are filled
3. Check network tab to see if the API request is being made

### Styling issues

1. Clear your browser cache
2. Run `npm run build` to regenerate the production build
3. Check if Tailwind CSS is properly configured

## Support

For issues or questions, please open an issue on GitHub or contact support.

## License

MIT License - feel free to use this for your agency or clients!

## Credits

Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.
