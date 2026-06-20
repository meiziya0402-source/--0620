import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Github, Send, MessageSquare, Compass, CheckCircle2, 
  Sparkles, Globe, MapPin, ArrowUpRight, HelpCircle, Play
} from 'lucide-react';

export default function ContactMe() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("请填写姓名、邮箱和留言内容哦！");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real high-vibe submission callback
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div id="contact-me-section-wrapper" className="min-h-[calc(100vh-92px)] text-white py-8 max-w-7xl mx-auto px-6">
      
      {/* Badge + Header */}
      <div className="flex flex-col items-center justify-center text-center space-y-3 mb-12">
        <div className="px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-200 text-xs font-semibold uppercase tracking-widest">
          Let's work together
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white relative">
          Get In Touch <span className="text-pink-500">联系我</span>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
        </h2>
        <p className="text-sm text-slate-400 font-light max-w-sm pt-2">
          有项目需求、技术切磋或数字游民等讨论，欢迎通过以下渠道直接联系我。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Contact Links (Email, Douyin, Xiaohongshu, GitHub) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/40 p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="text-lg font-bold text-white tracking-wide border-b border-slate-900 pb-4">
              Contact Information
            </h3>

            {/* Custom styled list fields */}
            <div id="contact-direct-links-list" className="space-y-4">
              
              {/* 1. Email link row */}
              <a 
                href="mailto:meiziya0402@gmail.com"
                className="group flex gap-4 p-4 rounded-2xl border border-slate-800 bg-slate-950/30 hover:border-purple-500/30 hover:bg-purple-950/5 transition-all duration-300"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1 overflow-hidden">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono block">邮箱地址 Email</span>
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-white truncate block">meiziya0402@gmail.com</span>
                </div>
              </a>

              {/* 2. Douyin Link row */}
              <a 
                href="https://www.douyin.com/" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="group flex gap-4 p-4 rounded-2xl border border-slate-800 bg-slate-950/30 hover:border-pink-500/30 hover:bg-pink-950/5 transition-all duration-300"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play className="w-5 h-5 fill-pink-400/20 ml-0.5" />
                </div>
                <div className="space-y-1 overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">抖音主页 Douyin</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-600 group-hover:text-pink-400" />
                  </div>
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-white truncate block">@MeiZiYa Creative Tech</span>
                </div>
              </a>

              {/* 3. Xiaohongshu Link row */}
              <a 
                href="https://www.xiaohongshu.com/" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="group flex gap-4 p-4 rounded-2xl border border-slate-800 bg-slate-950/30 hover:border-red-500/30 hover:bg-red-950/5 transition-all duration-300"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="space-y-1 overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">小红书主页 RedBook</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-600 group-hover:text-rose-400" />
                  </div>
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-white truncate block">@梅子呀的创意灵感箱</span>
                </div>
              </a>

              {/* 4. GitHub Link row */}
              <a 
                href="https://github.com/meiziya" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="group flex gap-4 p-4 rounded-2xl border border-slate-800 bg-slate-950/30 hover:border-indigo-500/30 hover:bg-indigo-950/5 transition-all duration-300"
              >
                <div className="w-11 h-11 shrink-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-slate-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div className="space-y-1 overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">GitHub Profile</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-600 group-hover:text-indigo-400" />
                  </div>
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-white truncate block">github.com/meiziya</span>
                </div>
              </a>

            </div>

            {/* Availability status panel */}
            <div className="pt-6 border-t border-slate-900 flex items-center gap-3.5 px-1 bg-gradient-to-r from-emerald-950/10 to-transparent p-3 rounded-xl border border-emerald-950/15">
              <span className="relative flex h-3.5 w-3.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
              </span>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-white block">Current Availability Status</span>
                <span className="text-[11px] text-slate-400 font-light block leading-normal">Available for freelance work, creative visual codings, and full-time opportunities.</span>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Direct Message Box Form (Image 6 card) */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/40 p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg font-bold text-white tracking-wide border-b border-slate-900 pb-4 mb-6">
              Send Me a Message
            </h3>

            {/* Contact Form Element */}
            <form onSubmit={handleSubmit} className="space-y-5 text-sm">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="form-input-name" className="text-xs text-slate-400 font-medium">Your Name</label>
                  <input 
                    id="form-input-name"
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-purple-500 p-3 rounded-xl outline-none text-white font-sans transition-all placeholder-slate-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="form-input-email" className="text-xs text-slate-400 font-medium">Your Email</label>
                  <input 
                    id="form-input-email"
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-purple-500 p-3 rounded-xl outline-none text-white font-sans transition-all placeholder-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-input-subject" className="text-xs text-slate-400 font-medium">Subject</label>
                <input 
                  id="form-input-subject"
                  type="text" 
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Enter message topic"
                  className="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-purple-500 p-3 rounded-xl outline-none text-white font-sans transition-all placeholder-slate-700"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="form-input-message" className="text-xs text-slate-400 font-medium">Your Message</label>
                <textarea 
                  id="form-input-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your thoughts or project parameters..."
                  className="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700 focus:border-purple-500 p-3 rounded-xl outline-none text-white font-sans transition-all placeholder-slate-700 resize-none leading-relaxed"
                />
              </div>

              {/* Submit triggers */}
              <div className="pt-2">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-sm shadow-md shadow-pink-500/10 hover:shadow-pink-500/25 transition-all flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 select-none cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      <span>Transmitting message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>

            {/* Success message popup inside element */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-3.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="font-semibold block">Message Sent Successfully!</strong>
                    <span className="text-[11px] text-emerald-400/80 font-light block mt-0.5">感谢您的来信！消息已安全存入本地收件箱。梅子呀会尽快给您回复并在后台同步！</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

    </div>
  );
}
