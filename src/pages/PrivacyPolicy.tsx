import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import BackButton from '@/components/BackButton';
import { Shield, Eye, Lock, Users, Mail, Calendar } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Privacy Policy — SmartMind"
        description="How SmartMind collects, uses, and protects your data, including our use of Google AdSense, cookies, and third-party advertising vendors."
        path="/privacy"
      />
      <Navbar />
      <main className="flex-1 pt-24 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-4">
            <BackButton />
          </div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Privacy Policy</h1>
              <p className="text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Last updated: December 2026
              </p>
            </div>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-primary" />
                Information We Collect
              </h2>
              <p className="text-muted-foreground mb-4">
                Smart Mind collects the following types of information to provide and improve our educational services:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Account Information:</strong> Email address and profile data when you create an account.</li>
                <li><strong>Usage Data:</strong> Learning progress, quiz scores, and interaction history to personalize your experience.</li>
                <li><strong>Device Information:</strong> Browser type, device type, and language preferences for optimization.</li>
                <li><strong>Voice Data:</strong> Voice input may be processed by your browser or its speech service. Transcribed text is handled like other text you submit. Provider retention practices can vary.</li>
              </ul>
            </section>

            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                How We Use Your Information
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>Provide personalized AI-powered learning assistance</li>
                <li>Generate study notes and quizzes tailored to your curriculum</li>
                <li>Track and display your learning progress and streaks</li>
                <li>Improve the service and identify learning-content problems</li>
                <li>Send important updates about your account and our service</li>
              </ul>
            </section>

            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Data Sharing & Third Parties
              </h2>
              <p className="text-muted-foreground mb-4">
                We do not sell your personal information. We may share data with:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>AI Service Providers:</strong> To process the questions, conversation context and attachments needed to produce a response. Do not submit private identifiers or other sensitive information.</li>
                <li><strong>Analytics Services:</strong> To understand usage patterns and improve the platform.</li>
              </ul>
            </section>

            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4">Advertising &amp; Cookies</h2>
              <p className="text-muted-foreground mb-4">
                Smart Mind is free and supported by advertising. We use Google AdSense to display ads
                on some pages of this site.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this or other websites.</li>
                <li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites on the Internet.</li>
                <li>Third parties may place and read cookies on your browser, or use web beacons and IP addresses, to collect information as a result of ad serving on this website.</li>
                <li>
                  You may opt out of personalized advertising by visiting{' '}
                  <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a>
                  , or opt out of third-party vendor cookies at{' '}
                  <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">aboutads.info</a>.
                </li>
                <li>
                  Learn more about{' '}
                  <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    how Google uses data when you use our partners' sites or apps
                  </a>.
                </li>
                <li>We do not use personalized advertising to target users we know to be under 13, and we do not send Google any personally identifiable or sensitive information.</li>
                <li>We use Google Analytics, which sets cookies to measure how the site is used.</li>
              </ul>
            </section>


            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4">Children's Privacy</h2>
              <p className="text-muted-foreground">
                Smart Mind is designed for educational purposes and may be used by students of all ages. 
                We are committed to protecting children's privacy and comply with applicable child protection laws. 
                We do not knowingly collect personal information from children under 13 without parental consent. 
                Parents or guardians can contact us to review, delete, or manage their child's information.
              </p>
            </section>

            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4">Data Security</h2>
              <p className="text-muted-foreground">
                We use secure connections and authenticated access for account features. Access controls help protect stored data,
                but no method of transmission or storage is completely secure. Avoid sending sensitive information in questions or attachments.
              </p>
            </section>

            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4">Your Rights</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Access:</strong> Request a copy of your personal data.</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information.</li>
                <li><strong>Deletion:</strong> Request deletion of your account and data.</li>
                <li><strong>Portability:</strong> Receive your data in a portable format.</li>
              </ul>
            </section>

            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Contact Us
              </h2>
              <p className="text-muted-foreground">
                For privacy-related questions or to exercise your rights, contact us at:{' '}
                <a href="mailto:mukunzibernard59@gmail.com" className="text-primary hover:underline">
                  mukunzibernard59@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
