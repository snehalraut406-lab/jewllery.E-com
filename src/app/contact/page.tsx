"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif tracking-tight text-zinc-900 mb-6">Concierge</h1>
          <div className="w-24 h-px bg-zinc-300 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-lg text-zinc-500 font-light leading-relaxed">
            Whether you are inquiring about a custom design or seeking technical 
            support, our team is here to provide exceptional service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Contact Details */}
          <div className="md:col-span-1 space-y-12">
            <div className="space-y-6">
              <h3 className="text-xl font-serif text-zinc-900 mb-4 tracking-wide pb-2 border-b border-zinc-100">Contact Details</h3>
              
              <div className="flex items-start space-x-4">
                <div className="bg-zinc-50 p-3 rounded-full text-zinc-900">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-zinc-400 mb-1">Email Distribution</h4>
                  <p className="text-zinc-900 font-medium">concierge@luxeaura.com</p>
                  <p className="text-zinc-500 text-sm">press@luxeaura.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-zinc-50 p-3 rounded-full text-zinc-900">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-zinc-400 mb-1">Customer Support</h4>
                  <p className="text-zinc-900 font-medium">+1 (555) 012-3456</p>
                  <p className="text-zinc-500 text-sm">Mon - Fri: 9:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-zinc-50 p-3 rounded-full text-zinc-900">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold text-zinc-400 mb-1">Global Headquarters</h4>
                  <p className="text-zinc-900 font-medium">123 Artisan Ln.</p>
                  <p className="text-zinc-500 text-sm">London, UK W1A 1AA</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 bg-zinc-50">
               <h4 className="text-sm font-semibold uppercase tracking-widest text-zinc-900 mb-4">Book a Private Viewing</h4>
               <p className="text-sm text-zinc-500 font-light mb-6">Experience our collection in person. Appointments are available weekly.</p>
               <button className="w-full py-3 bg-zinc-900 text-white text-xs uppercase tracking-[0.2em] font-medium hover:bg-zinc-800 transition-colors">
                 Schedule Now
               </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2 bg-white border border-zinc-100 p-8 md:p-12 shadow-sm">
            <h3 className="text-xl font-serif text-zinc-900 mb-10 tracking-wide">Direct Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest font-semibold text-zinc-900">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-zinc-50 border-transparent border focus:border-zinc-300 focus:bg-white outline-none transition-all text-zinc-900"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest font-semibold text-zinc-900">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-zinc-50 border-transparent border focus:border-zinc-300 focus:bg-white outline-none transition-all text-zinc-900"
                    placeholder="example@email.com"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs uppercase tracking-widest font-semibold text-zinc-900">Subject</label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-zinc-50 border-transparent border focus:border-zinc-300 focus:bg-white outline-none transition-all text-zinc-900"
                  placeholder="Inquiry Topic"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest font-semibold text-zinc-900">Message</label>
                <textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-zinc-50 border-transparent border focus:border-zinc-300 focus:bg-white outline-none transition-all text-zinc-900 resize-none"
                  placeholder="How can we assist you?"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={status !== "idle"}
                className={`flex items-center justify-center space-x-3 w-full py-5 bg-black text-white uppercase tracking-[0.3em] text-xs font-semibold hover:bg-zinc-900 transition-all ${status !== "idle" ? "opacity-70" : ""}`}
              >
                {status === "idle" && (
                  <>
                    <span>Submit Inquiry</span>
                    <Send size={16} />
                  </>
                )}
                {status === "sending" && <span>Sending...</span>}
                {status === "sent" && <span>Inquiry Sent Successfully</span>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
