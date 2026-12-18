import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import ContentAd from '@/components/ContentAd';

const faqs = [
  {
    q: 'Is SmartMind really free?',
    a: 'Yes. Every feature — the TVET Library, Smart Tutor, Writer, Translator, Design Studio, and Homework Helper — is free. We are supported by small ads and community donations, never paywalls.',
  },
  {
    q: 'Do I need an account to use SmartMind?',
    a: 'No. You can use most tools without signing in. Creating a free account only lets you sync chat history and progress across devices.',
  },
  {
    q: 'Does SmartMind work offline?',
    a: 'The Writer Studio, App Planner, and downloaded notes work fully offline. Tools that call external services (Translate, Chat, Design Studio, Homework Helper) need an internet connection.',
  },
  {
    q: 'Which languages are supported?',
    a: 'The interface and Smart Tutor support English, French, Kinyarwanda, and Swahili. The Translator offers additional languages; translation accuracy and available speech voices vary.',
  },
  {
    q: 'What is the Rwanda TVET Library?',
    a: 'It is a searchable collection of available course notes and documents organized by sector, course, level, and module. Current holdings focus on Software Development. Resources vary by module. SmartMind is independent of the Rwanda TVET Board (RTB) and Rwanda Polytechnic.',
  },
  {
    q: 'How accurate are the Smart Tutor answers?',
    a: 'The Tutor generates responses using your question, conversation and available learning context. Answers are not individually reviewed before display and may be incorrect. Cross-check them with your teacher and official notes, especially for exams.',
  },
  {
    q: 'Can teachers use SmartMind?',
    a: 'Yes. Trainers are welcome to use the Smart Tutor to generate practice quizzes, the Writer Studio to prepare lesson notes, and the TVET Library to point students to structured revision material.',
  },
  {
    q: 'How is my data protected?',
    a: 'Some history is stored on your device. Questions and attachments may be processed by external services to provide answers. Account features use authenticated access. Do not include sensitive personal information in prompts; see the Privacy Policy for details.',
  },
  {
    q: 'Can I contribute content?',
    a: 'Absolutely. If you are a teacher, subject expert, or advanced student and would like to contribute notes or translations, email mukunzibernard59@gmail.com.',
  },
  {
    q: 'Is there a mobile app?',
    a: 'SmartMind is a Progressive Web App — you can install it to your phone home screen from any browser. A dedicated Android app is on the roadmap.',
  },
];

const FAQ: React.FC = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Frequently Asked Questions — SmartMind"
      description="Answers to common questions about SmartMind — free learning app for Rwanda TVET, homework, translation and AI tutoring."
      path="/faq"
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }}
    />
    <Navbar />
    <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
      <p className="text-muted-foreground mb-8">
        Everything you might want to know about SmartMind — how it works, what it costs, and how
        we protect your data.
      </p>

      <div className="space-y-6">
        {faqs.slice(0, 5).map((f) => (
          <details key={f.q} className="group rounded-xl border border-border bg-card p-5">
            <summary className="cursor-pointer font-semibold text-lg">{f.q}</summary>
            <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}

        <ContentAd />

        {faqs.slice(5).map((f) => (
          <details key={f.q} className="group rounded-xl border border-border bg-card p-5">
            <summary className="cursor-pointer font-semibold text-lg">{f.q}</summary>
            <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

export default FAQ;
