import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Database, UserCheck, ArrowLeft, HeartHandshake } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-swasira-mint">
      <Navbar />

      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-swasira-teal hover:text-swasira-teal-light transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Header Container */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-swasira-mint-border shadow-soft mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-swasira-mint text-swasira-teal border border-swasira-mint-border text-xs font-semibold mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-swasira-teal" />
            <span>Data Protection & Privacy Policy</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-swasira-teal">
            Privacy Policy
          </h1>
          <p className="text-xs text-swasira-muted mt-2">
            Last Updated: October 2026 | Effective Immediately
          </p>
          <p className="text-sm text-swasira-muted mt-4 leading-relaxed">
            At SWASIRA, your health and personal wellbeing data belong entirely to you. This Privacy Policy details how we collect, safeguard, and utilize information provided across our life-stage nutrition platform.
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-swasira-mint-border shadow-soft space-y-10 text-swasira-charcoal text-sm leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <Database className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">1. Information We Collect</h2>
            </div>
            <p className="text-swasira-muted">
              SWASIRA collects only the information necessary to construct personalized dietary recommendations and manage user accounts:
            </p>
            <ul className="list-disc list-inside space-y-2 text-swasira-muted pl-2">
              <li>
                <strong>Account Credentials:</strong> Full name, verified email address, and cryptographically hashed passwords.
              </li>
              <li>
                <strong>Profile & Biological Metrics:</strong> Age, biological sex, height, weight, and corresponding body mass metrics used solely for caloric estimation.
              </li>
              <li>
                <strong>Dietary & Clinical Indicators:</strong> Self-reported dietary preferences (Vegetarian, Non-Vegetarian, Eggetarian, Jain-friendly), documented food allergies, and declared wellness conditions (e.g., Migraine, Asthma, Immunity, Period Pain, Stress).
              </li>
              <li>
                <strong>Lifestyle Inputs:</strong> Sleep duration, daily water intake, activity rhythms, and flexible meal preferences entered during onboarding or dashboard reviews.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <UserCheck className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">2. How Your Information Is Used</h2>
            </div>
            <p className="text-swasira-muted">
              We process data strictly for core platform functionality:
            </p>
            <ul className="list-disc list-inside space-y-2 text-swasira-muted pl-2">
              <li>
                <strong>Nutritional Rule Matching:</strong> Filtering regional Indian dishes according to declared allergens and tailoring micronutrient density to your verified life stage.
              </li>
              <li>
                <strong>Progress Tracking:</strong> Maintaining your consistency streaks and weekly Flex Passes without judgmental penalties.
              </li>
              <li>
                <strong>Platform Integrity:</strong> Authenticating account sessions using JSON Web Tokens (JWT) and safeguarding backend endpoints against unauthorized access.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <Lock className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">3. Zero Third-Party Monetization</h2>
            </div>
            <p className="text-swasira-muted">
              We uphold a strict standard against data commercialization. We do not sell, rent, monetize, or license your medical, dietary, or personal identity information to advertising networks, insurance underwriters, pharmaceutical corporations, or data brokers.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <HeartHandshake className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">4. Data Security & Storage</h2>
            </div>
            <p className="text-swasira-muted">
              Industry-standard safeguards are employed across our architecture:
            </p>
            <ul className="list-disc list-inside space-y-2 text-swasira-muted pl-2">
              <li>
                <strong>Encryption:</strong> Password hashes generated via bcrypt with salted rounds; all transit traffic secured with TLS/SSL protocol encryption.
              </li>
              <li>
                <strong>Database Protection:</strong> Isolated application databases with parameterized ORM queries to prevent injection vulnerabilities.
              </li>
              <li>
                <strong>Session Control:</strong> Secure token lifecycles with immediate client-side and server-side invalidation upon sign-out.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-swasira-teal">5. Your Control & Rights</h2>
            <p className="text-swasira-muted">
              Every user retains complete sovereignty over their wellness profile. You may at any time:
            </p>
            <ul className="list-disc list-inside space-y-2 text-swasira-muted pl-2">
              <li>Update or amend your medical conditions, allergies, or dietary framework via the Onboarding update flow.</li>
              <li>Request an electronic copy of your saved nutrition history.</li>
              <li>Request the complete deletion of your account record and associated meal logs.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-swasira-teal">6. Contact & Inquiries</h2>
            <p className="text-swasira-muted">
              If you have any questions regarding this Privacy Policy or wish to exercise your data rights, please contact our compliance team directly at:
            </p>
            <div className="p-4 rounded-xl bg-swasira-mint/60 border border-swasira-mint-border text-xs text-swasira-charcoal font-medium">
              SWASIRA Health Technologies | Privacy & Data Governance Office
              <br />
              Email: privacy@swasira.org
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
