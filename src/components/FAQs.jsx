import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Heading from './Heading';

// Single FAQ Item
const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left"
      >
        <h3 className="text-white text-base font-medium">{question}</h3>

        <ChevronDown
          className={`text-white transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`text-white/70 mt-2 text-sm transition-all duration-300 overflow-hidden ${
          open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {answer}
      </div>
    </div>
  );
};

// Main FAQ Section
const FAQs = () => {
  const faqs = [
    {
      question: "How is AI Fiesta different from subscribing to each AI separately?",
      answer: "AI Fiesta brings together the world’s most powerful AI models — Grok 4, ChatGPT 5, Gemini 2.5 Pro, DeepSeek, Claude Sonnet 4, and Perplexity Sonar Pro — in one place. Instead of juggling multiple subscriptions and browser tabs, you get all answers side-by-side in a single chat window, plus exclusive features like Prompt Enhancer and Custom Projects."
    },
    {
      question: "Can I choose which AI models to use?",
      answer: "Yes, you can select from multiple AI models inside the platform."
    },
    {
      question: "Do I get unlimited messages?",
      answer: "Your plan determines how many messages you can send each month."
    },
    {
      question: "What happens if I run out of tokens?",
      answer: "You can upgrade, wait for the monthly reset, or purchase extra tokens."
    },
    {
      question: "Do you offer refunds?",
      answer: "Refund policies depend on your region and subscription terms."
    },
    {
      question: "How can I manage or cancel my subscription?",
      answer: "You can manage your subscription from your account settings page."
    },
    {
      question: "Where can I access the Community and the Promptbook?",
      answer: "You will get links inside the dashboard after logging in."
    },
    {
      question: "Can I use AI Fiesta on my phone?",
      answer: "Yes, it works on mobile devices through the web app."
    },
    {
      question: "Will I get free upgrades when new AI versions are released?",
      answer: "Yes! New version upgrades are included in all plans."
    },
  ];

  return (
    <div className="w-full lg:px-25 px-10 mx-auto bg-black p-6 rounded-2xl mt-15">
      <Heading Text="Frequently Asked Questions (FAQs)" />

      <div className="mt-5 glassy p-4">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQs;
