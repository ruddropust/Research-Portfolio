import React, { useState } from 'react';
import { profileData } from '../data/mockData';
import SEO from '../components/SEO';
import { Mail, MapPin, Send, CheckCircle2, GraduationCap, Bookmark } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

export default function Contact() {
  const { email, location, socialLinks, name } = profileData;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate sending email
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch for academic collaborations, research opportunities, or graduate scholarship evaluations." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
            Contact Me
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Reach out for research collaborations, graduate recruitment, or academic questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Contact details & Academic networks */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-850 pb-2">
                Digital Coordinates
              </h2>
              
              <div className="space-y-4 text-sm">
                {/* Email */}
                <div className="flex gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl flex-shrink-0 text-primary-700 dark:text-secondary-400 border border-slate-150 dark:border-slate-850">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white block">Institutional Email</span>
                    <a href={`mailto:${email}`} className="text-primary-750 dark:text-secondary-400 hover:underline">
                      {email}
                    </a>
                  </div>
                </div>

                {/* Office Location */}
                <div className="flex gap-4">
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl flex-shrink-0 text-primary-700 dark:text-secondary-400 border border-slate-150 dark:border-slate-850">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white block">Location</span>
                    <p className="text-slate-650 dark:text-slate-350 mt-0.5">{location}</p>
                    <p className="text-xs text-slate-400">AI & Medical Imaging Lab, School of Engineering</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Profiles Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-955 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-850 pb-2">
                Scholarly Networks
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: "Google Scholar", url: socialLinks.scholar, icon: <GraduationCap className="h-4 w-4 text-primary-750 dark:text-secondary-400" /> },
                  { name: "ORCID ID", url: socialLinks.orcid, icon: <Bookmark className="h-4 w-4 text-emerald-500" /> },
                  { name: "ResearchGate", url: socialLinks.researchgate, icon: <Bookmark className="h-4 w-4 text-blue-500" /> },
                  { name: "GitHub", url: socialLinks.github, icon: <Github className="h-4 w-4 text-slate-800 dark:text-white" /> },
                  { name: "LinkedIn", url: socialLinks.linkedin, icon: <Linkedin className="h-4 w-4 text-blue-700" /> }
                ].map((profile, index) => (
                  <a
                    key={index}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
                  >
                    {profile.icon}
                    <span>{profile.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
              
              {status === 'success' ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto animate-bounce" />
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Message Transmitted Successfully!</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    Thank you for your interest. A copy of your submission has been simulated, and I will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-250 text-xs font-bold rounded-lg transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-2">
                    Send a Message
                  </h2>
                  <p className="text-xs text-slate-400 mb-6">
                    Fill out the fields below and I'll receive your query at my institutional inbox.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-bold text-slate-505 dark:text-slate-400 uppercase tracking-wider block">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-350 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-secondary-500 text-sm"
                      />
                    </div>
                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-bold text-slate-505 dark:text-slate-400 uppercase tracking-wider block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-350 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-secondary-500 text-sm"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-xs font-bold text-slate-505 dark:text-slate-400 uppercase tracking-wider block">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-350 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-secondary-500 text-sm"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-xs font-bold text-slate-505 dark:text-slate-400 uppercase tracking-wider block">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows="6"
                      required
                      value={formData.message}
                      onChange={handleChange}
                        className="w-full px-3 py-2 border border-slate-350 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-secondary-500 text-sm"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary-700 hover:bg-primary-800 dark:bg-secondary-600 dark:hover:bg-secondary-750 text-white font-semibold shadow-sm transition-colors text-sm disabled:opacity-50"
                  >
                    {status === 'sending' ? (
                      'Transmitting...'
                    ) : (
                      <>
                        Send Message <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
