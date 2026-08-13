import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, User, MessageSquare, Tag, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const maxMessageLength = 500;

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email format';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      tempErrors.message = 'Message content cannot be empty';
    } else if (formData.message.length < 15) {
      tempErrors.message = 'Message must be at least 15 characters long';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > maxMessageLength) return;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const [sentMessages, setSentMessages] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      
      // Save sent message to list
      const newMessage = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setSentMessages((prev) => [newMessage, ...prev]);

      setSubmitted(true);

      // Trigger Confetti effect
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00E5FF', '#8B5CF6', '#FFFFFF'],
        });
      } catch (err) {
        // Fallback gracefully
      }
    }, 1200);
  };

  return (
    <section id="contact" className="section-container" style={{ paddingTop: '120px', minHeight: '85vh' }}>
      <div className="section-tag">
        <Mail size={14} />
        <span>Get In Touch</span>
      </div>

      <h2 className="section-title">
        Let's Build Something <br />
        <span className="text-gradient-accent">Extraordinary Together</span>
      </h2>
      <p className="section-desc">
        Have a project idea, security inquiry, software opportunity, or just want to connect? Send me a message below.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '50px',
          alignItems: 'start',
        }}
      >
        {/* Contact Info & Sent Messages List */}
        <div>
          <div className="glass-card" style={{ padding: '36px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Direct Communication</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: '1.7' }}>
              I am actively reviewing recruitment opportunities, open-source collaborations, and security initiatives.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'rgba(0, 229, 255, 0.1)',
                    border: '1px solid rgba(0, 229, 255, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email Address</div>
                  <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>ajjarsaniya2007@gmail.com</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'rgba(124, 58, 237, 0.08)',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  <User size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</div>
                  <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>Changa, Gujarat, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Sent Messages Section on Same Page */}
          {sentMessages.length > 0 && (
            <div className="glass-card" style={{ padding: '28px' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--text-main)' }}>
                Transmitted Messages ({sentMessages.length})
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {sentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      background: 'var(--bg-main)',
                      padding: '16px',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong style={{ fontSize: '0.92rem', color: 'var(--accent-primary)' }}>{msg.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{msg.time}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>
                      {msg.subject}
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>
                      "{msg.message}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Form or Success State */}
        <div className="glass-card" style={{ padding: '36px' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '2px solid #10B981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#10B981',
                  margin: '0 auto 24px',
                  boxShadow: '0 0 30px rgba(16, 185, 129, 0.3)',
                }}
              >
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '12px' }}>Message Dispatched!</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '24px' }}>
                Thank you, <strong style={{ color: 'var(--accent-primary)' }}>{formData.name}</strong>. Your message is rendered below on this page.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="btn-secondary"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '24px' }}>Send A Direct Message</h3>

              {/* Name */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Jenkins"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'var(--bg-main)',
                    border: errors.name ? '1px solid #EF4444' : '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    outline: 'none',
                    fontSize: '0.95rem',
                  }}
                />
                {errors.name && (
                  <span style={{ color: '#EF4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                    <AlertCircle size={12} /> {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. sarah@company.com"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'var(--bg-main)',
                    border: errors.email ? '1px solid #EF4444' : '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    outline: 'none',
                    fontSize: '0.95rem',
                  }}
                />
                {errors.email && (
                  <span style={{ color: '#EF4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                    <AlertCircle size={12} /> {errors.email}
                  </span>
                )}
              </div>

              {/* Subject */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Project Inquiry & Collaboration"
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'var(--bg-main)',
                    border: errors.subject ? '1px solid #EF4444' : '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    outline: 'none',
                    fontSize: '0.95rem',
                  }}
                />
                {errors.subject && (
                  <span style={{ color: '#EF4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                    <AlertCircle size={12} /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Message</label>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {formData.message.length} / {maxMessageLength}
                  </span>
                </div>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details regarding your request..."
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'var(--bg-main)',
                    border: errors.message ? '1px solid #EF4444' : '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    outline: 'none',
                    fontSize: '0.95rem',
                    resize: 'vertical',
                  }}
                />
                {errors.message && (
                  <span style={{ color: '#EF4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                    <AlertCircle size={12} /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {isSubmitting ? (
                  <span>Processing Submission...</span>
                ) : (
                  <>
                    <span>Transmit Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
