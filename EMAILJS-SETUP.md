# EmailJS Setup Guide

The contact form is now configured to use EmailJS to send emails directly from the frontend. Follow these steps to complete the setup:

## Step 1: Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (free tier includes 200 emails/month)

## Step 2: Create an Email Service

1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Follow the setup instructions:
   - For Gmail: You'll need to connect your Gmail account
   - For other providers: Follow their specific instructions
5. Note your **Service ID** (e.g., `service_abc123`)

## Step 3: Create an Email Template

1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this template structure:

**Template Name:** Contact Form Submission

**Subject:** New Contact Form Message from {{from_name}}

**Content:**
```
Hello,

You have received a new message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

4. Save the template and note your **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Your Public Key

1. Go to **Account** > **General** in your EmailJS dashboard
2. Find your **Public Key** (also called API Key)
3. Copy the key (e.g., `abcdefghijklmnop`)

## Step 5: Configure the Application

You have two options:

### Option A: Environment Variables (Recommended for Production)

1. Create a `.env` file in the root of your project:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```

2. Add `.env` to your `.gitignore` file (if not already there)

### Option B: Direct Configuration

Edit `client/src/lib/emailjs.config.ts` and replace the placeholder values:

```typescript
export const emailjsConfig = {
  publicKey: "your_public_key_here",
  serviceId: "your_service_id_here",
  templateId: "your_template_id_here",
  recipientEmail: "hammadtariq.me@gmail.com", // Already set
};
```

## Step 6: Test the Contact Form

1. Start your development server: `npm run dev`
2. Navigate to the contact form on your site
3. Fill out and submit the form
4. Check your email inbox (hammadtariq.me@gmail.com) for the message

## Troubleshooting

### "EmailJS is not configured" Error
- Make sure you've set all three values (publicKey, serviceId, templateId)
- If using environment variables, restart your dev server after adding them

### Emails Not Sending
- Check the browser console for error messages
- Verify your EmailJS service is connected and active
- Check your email service quota (free tier: 200 emails/month)
- Verify the template variables match the ones in `use-contact.ts`

### Template Variables Not Working
- Make sure your template uses: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{message}}`, `{{reply_to}}`
- These must match exactly (case-sensitive)

## Security Notes

- **Never commit your EmailJS credentials to version control**
- Use environment variables for production deployments
- The public key is safe to expose in frontend code (it's designed for client-side use)
- Consider adding rate limiting or CAPTCHA for production use

## Firebase Deployment

When deploying to Firebase, you'll need to set environment variables in Firebase Hosting:

1. Unfortunately, Firebase Hosting doesn't support environment variables directly
2. For production, you can either:
   - Use Option B (direct configuration) and keep credentials in the code (public key is safe)
   - Or use Firebase Functions to handle email sending server-side

For now, the simplest approach is to use direct configuration in `emailjs.config.ts` since the public key is designed to be used client-side.


