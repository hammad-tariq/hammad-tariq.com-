import { useMutation } from "@tanstack/react-query";
import emailjs from "@emailjs/browser";
import type { ContactMessage } from "@shared/types";
import { useToast } from "./use-toast";
import { emailjsConfig } from "@/lib/emailjs.config";

export function useContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ContactMessage) => {
      // Check if EmailJS is configured
      if (
        emailjsConfig.publicKey === "YOUR_PUBLIC_KEY" ||
        emailjsConfig.serviceId === "YOUR_SERVICE_ID" ||
        emailjsConfig.templateId === "YOUR_TEMPLATE_ID"
      ) {
        throw new Error(
          "EmailJS is not configured. Please set up your EmailJS credentials. See client/src/lib/emailjs.config.ts for instructions."
        );
      }

      // Initialize EmailJS with public key
      emailjs.init(emailjsConfig.publicKey);

      // Prepare template parameters
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone || "Not provided",
        message: data.message,
        to_email: emailjsConfig.recipientEmail,
        reply_to: data.email,
      };

      // Send email using EmailJS
      const response = await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        templateParams
      );

      if (response.status !== 200) {
        throw new Error("Failed to send email. Please try again.");
      }

      return {
        success: true,
        message: "Thank you for your message! I'll get back to you soon.",
      };
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });
}
