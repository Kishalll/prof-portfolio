import React, { useState } from 'react';
import { 
  Mail, 
  Github, 
  Linkedin, 
  GraduationCap, 
  Send, 
  Copy, 
  Check, 
  ArrowUpRight
} from 'lucide-react';


export const ContactCanvas: React.FC = () => {

  // Header Elements

  // Column Targets





  // Interactive Form State
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [dispatched, setDispatched] = useState(false);


  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kishal2007@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;

    const mailtoUrl = `mailto:kishal2007@gmail.com?subject=${encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name || 'Portfolio Collaborator'}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(mailtoUrl, '_blank');
    setDispatched(true);
    setTimeout(() => setDispatched(false), 4000);
  };

  return (
    <section
      className="relative pt-2 pb-2 sm:pt-4 sm:pb-4 w-full scroll-mt-16" 
      id="contact"
    >

      {/* 4. MAIN CONTENT DOM (Kept in layout; measured then revealed) */}
      <div className="flex flex-col gap-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="space-y-3 max-w-3xl">
          <h2
            className="reveal text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight inline-block"
          >
            Let's Connect &amp; Build Together
          </h2>

          <p
            className="reveal text-zinc-300 text-sm sm:text-base leading-relaxed"
          >
            I'm actively looking for opportunities in Systems Engineering, Applied AI/ML, and Software Development. Whether you have an internship role, a project idea, or just want to chat, feel free to reach out!
          </p>
        </div>

        {/* 2-COLUMN COLLABORATIVE CONTACT CANVAS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN (5 Cols): Direct Connection Badges */}
          <div className="reveal-tilt lg:col-span-5 flex flex-col gap-4">
            
            {/* Email Connection Badge */}
            <div className="p-5 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border hover:border-kiwi/50 transition-all duration-300 flex items-center justify-between gap-4 shadow-xl group">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-black border border-kiwi/30 flex items-center justify-center shrink-0 text-kiwi">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">Email</span>
                  <a 
                    href="mailto:kishal2007@gmail.com"
                    className="text-sm sm:text-base font-bold text-white hover:text-kiwi transition-colors truncate block py-1.5 -my-1.5"
                  >
                    kishal2007@gmail.com
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                data-cursor="Copy"
                className="w-11 h-11 sm:w-auto sm:h-auto sm:p-2 inline-flex items-center justify-center rounded-lg bg-black/80 border border-zinc-800 hover:border-kiwi text-zinc-400 hover:text-white transition-all shrink-0 cursor-pointer"
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                {copiedEmail ? <Check size={16} className="text-kiwi" /> : <Copy size={16} />}
              </button>
            </div>

            {/* GitHub Profile Badge */}
            <a
              href="https://github.com/Kishalll"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border hover:border-kiwi/50 transition-all duration-300 flex items-center justify-between gap-4 shadow-xl group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-black border border-yellow/30 flex items-center justify-center shrink-0 text-yellow">
                  <Github size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">GitHub</span>
                  <span className="text-sm sm:text-base font-bold text-white group-hover:text-yellow transition-colors truncate block">
                    github.com/Kishalll
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-zinc-500 group-hover:text-yellow transition-colors shrink-0" />
            </a>

            {/* LinkedIn Profile Badge */}
            <a
              href="https://www.linkedin.com/in/kishal-p-0a13842b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border hover:border-kiwi/50 transition-all duration-300 flex items-center justify-between gap-4 shadow-xl group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-black border border-chartreuse/30 flex items-center justify-center shrink-0 text-chartreuse">
                  <Linkedin size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">LinkedIn</span>
                  <span className="text-sm sm:text-base font-bold text-white group-hover:text-chartreuse transition-colors truncate block">
                    Kishal P on LinkedIn
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-zinc-500 group-hover:text-chartreuse transition-colors shrink-0" />
            </a>

            {/* Academic Affiliation */}
            <div className="p-5 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border hover:border-kiwi/50 transition-all duration-300 flex items-center gap-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-black border border-white/20 flex items-center justify-center shrink-0 text-white">
                <GraduationCap size={18} />
              </div>
              <div>
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">Education</span>
                <p className="text-sm font-semibold text-white">VIT Chennai &bull; B.Tech Computer Science</p>
                <span className="text-xs text-zinc-500 font-mono">3rd Year (Class of 2028)</span>
              </div>
            </div>

            {/* Status Pill */}
            <div className="p-3.5 rounded-xl bg-black/60 border border-kiwi/30 flex items-center gap-2.5 text-xs font-mono text-kiwi">
              <span className="w-2 h-2 rounded-full bg-kiwi animate-ping shrink-0" />
              <span>Status: Available for Internships</span>
            </div>
          </div>

          {/* RIGHT COLUMN (7 Cols): Message Composer Card */}
          <div className="reveal-tilt lg:col-span-7">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-kiwi-surface/85 border border-kiwi-border shadow-2xl overflow-hidden h-full flex flex-col justify-between gap-6">
              
              {/* CARD HEADER */}
              <div className="pb-4 border-b border-kiwi-border/60">
                <h3 className="text-xl font-bold text-white tracking-tight">Send a Message</h3>
              </div>

              {/* INPUT FORM FIELDS */}
              <form onSubmit={handleSendMessage} className="space-y-4 relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-zinc-300 block">Your Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="Alex Vance"
                      id="contact-name"
                    value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-zinc-800 text-white placeholder-zinc-600 text-base sm:text-sm font-sans focus:outline-none focus:border-kiwi transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-zinc-300 block">Your Email</label>
                    <input 
                      type="email"
                      required
                      placeholder="alex@company.com"
                      id="contact-email"
                    value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-zinc-800 text-white placeholder-zinc-600 text-base sm:text-sm font-sans focus:outline-none focus:border-kiwi transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-zinc-300 block">Subject</label>
                  <input 
                    type="text"
                    placeholder="Project Inquiry / Engineering Role"
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-zinc-800 text-white placeholder-zinc-600 text-base sm:text-sm font-sans focus:outline-none focus:border-kiwi transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-zinc-300 block">Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell me about your project, timeline, or engineering opportunity..."
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/80 border border-zinc-800 text-white placeholder-zinc-600 text-base sm:text-sm font-sans focus:outline-none focus:border-kiwi transition-colors resize-none"
                  />
                </div>

                {/* SEND BUTTON */}
                <div className="pt-2 flex items-center justify-between gap-4 relative">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-kiwi text-black font-semibold text-sm whitespace-nowrap min-h-12 sm:min-h-0 hover:bg-yellow transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-kiwi/20 cursor-pointer"
                  >
                    <span>Open in Email App</span>
                    <Send size={15} />
                  </button>

                  {dispatched && (
                    <span className="text-xs font-mono text-kiwi flex items-center gap-1.5 animate-pulse">
                      <Check size={14} /> Opening email client...
                    </span>
                  )}
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
