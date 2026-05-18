/**
 * EmailJS Configuration
 * 
 * To set up EmailJS:
 * 1. Sign up at https://www.emailjs.com/
 * 2. Create an email service (Gmail, Outlook, etc.)
 * 3. Create an email template
 * 4. Get your Public Key from Account > API Keys
 * 5. Update the values below or use environment variables
 */

export const emailjsConfig = {
  // Your EmailJS Public Key (found in Account > API Keys)
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
  
  // Your EmailJS Service ID (found in Email Services)
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
  
  // Your EmailJS Template ID (found in Email Templates)
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
  
  // Recipient email (your email address)
  recipientEmail: "hammadtariq.me@gmail.com",
};


