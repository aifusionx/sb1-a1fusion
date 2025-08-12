import { MessageSquare } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirebaseError } from '../../lib/firebase';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    
    const firstName = formData.get('first-name')?.toString().trim();
    const lastName = formData.get('last-name')?.toString().trim();
    const email = formData.get('email')?.toString().trim();
    const phone = formData.get('phone')?.toString().trim();
    const message = formData.get('message')?.toString().trim();

    // Validate required fields
    if (!firstName || !lastName || !email || !message) {
      throw new Error('Please fill in all required fields');
    }

    const contactData = {
      firstName,
      lastName,
      email,
      phone: phone || null,
      message,
      status: 'pending',
      timestamp: new Date(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    try {
      await addDoc(collection(db, 'contacts'), contactData);
      
      // Send email using Resend via Supabase Edge Function
      const emailResponse = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone: phone || undefined,
          message,
        }),
      });

      if (!emailResponse.ok) {
        const emailError = await emailResponse.json();
        throw new Error(emailError.error || 'Failed to send email notification');
      }
      
      setSuccess(true);
      e.currentTarget.reset();
    } catch (error) {
      setError(handleFirebaseError(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
      onSubmit={handleSubmit}
    >
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500">
          {error}
        </div>
      )}
      
      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-500">
          Thank you! We'll be in touch soon with your mockup.
        </div>
      )}

      <div>
        <label htmlFor="first-name" className="block text-sm font-medium mb-2">
          First Name
        </label>
        <input
          type="text"
          id="first-name"
          name="first-name"
          className="form-input"
          required
        />
      </div>

      <div>
        <label htmlFor="last-name" className="block text-sm font-medium mb-2">
          Last Name
        </label>
        <input
          type="text"
          id="last-name"
          name="last-name"
          className="form-input"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className="form-input"
          required
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-2">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="form-input"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          className="form-input"
          placeholder="Tell us about your business and what you're looking for in your website..."
          required
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-gradient text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          'Submitting...'
        ) : (
          <>
            <MessageSquare className="w-5 h-5" />
            Request Free Mockup
          </>
        )}
      </button>
    </motion.form>
  );
}