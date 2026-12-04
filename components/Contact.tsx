'use client';

import { FormEvent, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="section-wrap contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">HAVE A PROJECT IN MIND? <span>✳</span></p>
          <h2>Let&apos;s make<br /><span>it happen.</span></h2>
          <p className="body-copy">Have an idea, an opportunity, or simply want to connect? Send me a message. I&apos;d be glad to hear from you.</p>
          <a className="contact-email" href="mailto:arpon.front@gmail.com">arpon.front@gmail.com <span>↗</span></a>
          <div className="contact-meta"><span>KUSHTIA, BANGLADESH</span><span>+880 17016 34403</span></div>
        </div>
        <div className="contact-form-card">
          <div className="form-heading"><span>DROP A MESSAGE</span><span>✳</span></div>
          <form ref={formRef} onSubmit={sendEmail}>
            <label htmlFor="from_name">Your name</label>
            <input id="from_name" name="from_name" type="text" placeholder="How should I call you?" required />
            <label htmlFor="reply_to">Email address</label>
            <input id="reply_to" name="reply_to" type="email" placeholder="you@example.com" required />
            <label htmlFor="message">Your message</label>
            <textarea id="message" name="message" rows={4} placeholder="Tell me a little about it..." required />
            <button className="button button-primary submit-button" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <span>↗</span>
            </button>
            {status === 'success' && <p className="form-status success" role="status">Message sent successfully. Thank you!</p>}
            {status === 'error' && <p className="form-status error" role="alert">Email sending is not configured or the request failed. Please email me directly instead.</p>}
          </form>
          <p className="form-note">The form uses EmailJS. Add your EmailJS credentials to <code>.env.local</code> to enable it.</p>
        </div>
      </div>
    </section>
  );
}
