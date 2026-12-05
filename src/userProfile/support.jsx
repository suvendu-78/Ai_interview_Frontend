import React, { useState } from "react";

import {
  Headset,
  Mail,
  MessageCircle,
  Send,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Phone,
} from "lucide-react";

import Sidebar from "./sidebar.jsx";

const Support = ({ onLogout }) => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");

  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "How can I start a mock interview?",
      answer:
        "Go to the Mock Interviews section, select your preferred interview category, and click Start Interview.",
    },
    {
      question: "Can I check my previous interview results?",
      answer:
        "Yes. Visit the My Progress or Performance section to review your interview scores and performance.",
    },
    {
      question: "How can I update my profile?",
      answer:
        "Visit your Dashboard and click on Edit Profile to update your personal information.",
    },
    {
      question: "What should I do if I face a technical issue?",
      answer:
        "Submit a support request using the form on this page with details about the issue.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject.trim() || !message.trim() || !email.trim()) {
      alert("Please fill all fields.");
      return;
    }

    alert("Your support request has been submitted successfully!");

    setSubject("");
    setMessage("");
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <Sidebar onLogout={onLogout} />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-5 md:p-8">
          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Help & Support
            </h1>

            <p className="text-slate-500 mt-2">
              We're here to help you with any questions or issues.
            </p>
          </div>

          {/* CONTACT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Mail size={24} />
              </div>

              <h2 className="font-bold text-lg">Email Support</h2>

              <p className="text-sm text-slate-500 mt-2">
                Get help through email.
              </p>

              <a
                href="mailto:support@example.com"
                className="text-blue-600 text-sm font-semibold mt-4 inline-block"
              >
                Send Email
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-4">
                <MessageCircle size={24} />
              </div>

              <h2 className="font-bold text-lg">Contact Support</h2>

              <p className="text-sm text-slate-500 mt-2">
                Send us your questions and feedback.
              </p>

              <a
                href="#support-form"
                className="text-blue-600 text-sm font-semibold mt-4 inline-block"
              >
                Contact Us
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <Clock size={24} />
              </div>

              <h2 className="font-bold text-lg">Support Hours</h2>

              <p className="text-sm text-slate-500 mt-2">
                Check our support availability.
              </p>

              <p className="text-sm font-semibold text-slate-700 mt-4">
                Contact us anytime by email.
              </p>
            </div>
          </div>

          {/* SUPPORT FORM + FAQ */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* SUPPORT FORM */}
            <section
              id="support-form"
              className="bg-white border border-slate-200 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Headset size={23} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Submit a Support Request
                  </h2>

                  <p className="text-sm text-slate-500">
                    Tell us how we can help.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-5">
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-medium mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Enter your subject"
                    required
                    className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your issue..."
                    rows={6}
                    required
                    className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Send size={18} />
                  Submit Request
                </button>
              </form>
            </section>

            {/* FAQ SECTION */}
            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
                  <HelpCircle size={23} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Frequently Asked Questions
                  </h2>

                  <p className="text-sm text-slate-500">
                    Find answers to common questions.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-slate-50 transition"
                    >
                      <span className="text-sm font-semibold">
                        {faq.question}
                      </span>

                      {openFaq === index ? (
                        <ChevronUp size={19} className="shrink-0" />
                      ) : (
                        <ChevronDown size={19} className="shrink-0" />
                      )}
                    </button>

                    {openFaq === index && (
                      <div className="px-4 pb-4 text-sm text-slate-500 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* BOTTOM HELP BANNER */}
          <div className="mt-8 bg-blue-600 rounded-xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-5">
            <div>
              <h2 className="text-xl font-bold">Still need help?</h2>

              <p className="text-blue-100 text-sm mt-2">
                Send us your query and we'll help you find a solution.
              </p>
            </div>

            <a
              href="#support-form"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-blue-50 transition"
            >
              Get Support
            </a>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Support;
