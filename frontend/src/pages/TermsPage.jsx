import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, AlertTriangle, CheckCircle2, ArrowLeft, BookOpen } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TermsPage() {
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
            <Scale className="w-3.5 h-3.5 text-swasira-teal" />
            <span>Terms of Service & Usage Agreement</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-swasira-teal">
            Terms & Conditions
          </h1>
          <p className="text-xs text-swasira-muted mt-2">
            Last Updated: October 2026 | Effective Immediately
          </p>
          <p className="text-sm text-swasira-muted mt-4 leading-relaxed">
            Please read these Terms and Conditions carefully before accessing or utilizing SWASIRA. By creating an account or accessing the platform, you agree to be bound by these provisions.
          </p>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-swasira-mint-border shadow-soft space-y-10 text-swasira-charcoal text-sm leading-relaxed">
          {/* Section 1: Non-Medical Disclaimer */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <AlertTriangle className="w-5 h-5 text-swasira-amber-dark shrink-0" />
              <h2 className="font-serif text-xl font-bold">1. Critical Health & Medical Disclaimer</h2>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-swasira-amber-border text-xs text-swasira-amber-dark leading-relaxed">
              <strong>Mandatory Notice:</strong> SWASIRA provides personalized educational nutrition guidance based on traditional culinary patterns and generalized nutritional science. The platform does not dispense medical advice, clinical diagnoses, surgical recommendations, or prescription therapy. Always consult a certified physician, registered dietitian, or licensed healthcare practitioner before undertaking significant dietary modifications, particularly when managing chronic clinical diagnoses.
            </div>
          </section>

          {/* Section 2: Account Terms */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <ShieldCheck className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">2. User Accounts & Responsibilities</h2>
            </div>
            <p className="text-swasira-muted">
              To utilize SWASIRA personalized meal generation, you must register an account. By doing so, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-swasira-muted pl-2">
              <li>Provide truthful, accurate, and current information regarding your age, dietary preferences, and known allergens.</li>
              <li>Maintain the confidentiality of your authentication credentials.</li>
              <li>Promptly notify SWASIRA of any unauthorized usage or security concerns regarding your account.</li>
            </ul>
          </section>

          {/* Section 3: Allergen Notice */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <CheckCircle2 className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">3. Food Allergens & Ingredient Verification</h2>
            </div>
            <p className="text-swasira-muted">
              While SWASIRA filters database recipes based on allergens you report (such as Dairy, Gluten, Peanuts, Soy, or Tree Nuts), you remain exclusively responsible for verifying raw ingredient labels, culinary preparation methods, and cross-contamination risks prior to consuming any recommended dish.
            </p>
          </section>

          {/* Section 4: Acceptable Use */}
          <section className="space-y-3">
            <div className="flex items-center gap-2.5 text-swasira-teal">
              <BookOpen className="w-5 h-5 text-swasira-saffron shrink-0" />
              <h2 className="font-serif text-xl font-bold">4. Intellectual Property & Acceptable Use</h2>
            </div>
            <p className="text-swasira-muted">
              All platform algorithms, nutritional rule models, regional dish profiles, graphic designs, typography tokens, and software code are the intellectual property of SWASIRA. You may not copy, reverse engineer, scrape, redistribute, or commercially exploit any platform component without express prior written consent.
            </p>
          </section>

          {/* Section 5: Limitation of Liability */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-swasira-teal">5. Limitation of Liability</h2>
            <p className="text-swasira-muted">
              To the fullest extent permitted by applicable law, SWASIRA, its creators, contributors, and affiliates shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your access to or inability to access the platform, or any reliance placed upon meal suggestions or nutritional summaries.
            </p>
          </section>

          {/* Section 6: Modifications & Inquiries */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-swasira-teal">6. Modifications & Contact</h2>
            <p className="text-swasira-muted">
              We reserve the right to revise these terms to reflect evolving regulatory frameworks or platform enhancements. Continued usage following changes constitutes agreement to updated terms.
            </p>
            <div className="p-4 rounded-xl bg-swasira-mint/60 border border-swasira-mint-border text-xs text-swasira-charcoal font-medium">
              SWASIRA Platform Legal Operations
              <br />
              Email: legal@swasira.org
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
