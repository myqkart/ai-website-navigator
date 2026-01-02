'use client';

import React from 'react';

interface WebsiteProps {
  onContentChange: (content: string) => void;
}

const Website: React.FC<WebsiteProps> = ({ onContentChange }) => {
  // Extract content on mount
  React.useEffect(() => {
    const extractContent = () => {
      const sections = ['home', 'about', 'features', 'pricing', 'services', 'contact'];
      let content = 'WEBSITE CONTENT:\n\n';

      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          const title = element.querySelector('h1, h2')?.textContent || sectionId.toUpperCase();
          const text = element.innerText;
          content += `\n=== ${title.toUpperCase()} ===\n${text}\n`;
        }
      });

      onContentChange(content);
    };

    // Small delay to ensure DOM is ready
    setTimeout(extractContent, 100);
  }, [onContentChange]);

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      {/* Header */}
      <header className="bg-gradient-primary text-white p-5 md:px-10 flex items-center justify-between">
        <div className="text-2xl font-bold">🚀 TechCorp</div>
        <nav className="hidden md:flex gap-8">
          <a href="#home" className="hover:opacity-80 transition-opacity font-medium">
            Home
          </a>
          <a href="#about" className="hover:opacity-80 transition-opacity font-medium">
            About
          </a>
          <a href="#features" className="hover:opacity-80 transition-opacity font-medium">
            Features
          </a>
          <a href="#pricing" className="hover:opacity-80 transition-opacity font-medium">
            Pricing
          </a>
          <a href="#contact" className="hover:opacity-80 transition-opacity font-medium">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 px-10 text-center bg-gradient-to-br from-primary-50 to-purple-50">
        <h1 className="text-5xl font-bold text-gray-900 mb-5">
          Transform Your Business with AI
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Cutting-edge solutions that drive growth, efficiency, and innovation for
          businesses of all sizes
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">About Us</h2>
        <div className="text-gray-600 leading-relaxed space-y-5">
          <p>
            Founded in 2020, TechCorp has been at the forefront of AI innovation, helping
            businesses transform their operations through intelligent automation and
            data-driven insights. Our team of 50+ experts combines deep technical knowledge
            with industry expertise to deliver solutions that make a real impact.
          </p>
          <p>
            We serve over 500 companies worldwide, from startups to Fortune 500 enterprises,
            across industries including finance, healthcare, retail, and manufacturing.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-10 max-w-6xl mx-auto bg-gray-50">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Features</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong className="text-gray-900">🎯 Smart Analytics:</strong> Real-time data
            processing with advanced ML algorithms that identify patterns and predict trends.
          </p>
          <p>
            <strong className="text-gray-900">🤖 AI Automation:</strong> Automate repetitive
            tasks and workflows, saving your team 20+ hours per week.
          </p>
          <p>
            <strong className="text-gray-900">🔒 Enterprise Security:</strong> Bank-level
            encryption, SOC 2 Type II certified, with 99.99% uptime guarantee.
          </p>
          <p>
            <strong className="text-gray-900">🔌 Easy Integration:</strong> Connect with 100+
            tools including Salesforce, Slack, HubSpot, and custom APIs.
          </p>
          <p>
            <strong className="text-gray-900">📊 Custom Dashboards:</strong> Build beautiful,
            interactive dashboards tailored to your specific KPIs and metrics.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 px-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Pricing Plans</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Starter */}
          <div className="border-2 border-gray-200 rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Starter</h3>
            <div className="text-5xl font-bold text-primary-500 my-5">
              $49<span className="text-xl text-gray-500">/mo</span>
            </div>
            <ul className="text-left space-y-2 text-gray-600 mb-8">
              <li>✓ Up to 10,000 API calls</li>
              <li>✓ 5 team members</li>
              <li>✓ Basic analytics</li>
              <li>✓ Email support</li>
              <li>✓ 10 GB storage</li>
            </ul>
            <button className="w-full bg-gradient-primary text-white py-3 rounded-full font-semibold hover:scale-105 transition-transform">
              Get Started
            </button>
          </div>

          {/* Professional */}
          <div className="border-2 border-primary-500 rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Professional</h3>
            <div className="text-5xl font-bold text-primary-500 my-5">
              $199<span className="text-xl text-gray-500">/mo</span>
            </div>
            <ul className="text-left space-y-2 text-gray-600 mb-8">
              <li>✓ Up to 100,000 API calls</li>
              <li>✓ 25 team members</li>
              <li>✓ Advanced analytics</li>
              <li>✓ Priority support</li>
              <li>✓ 100 GB storage</li>
              <li>✓ Custom integrations</li>
            </ul>
            <button className="w-full bg-gradient-primary text-white py-3 rounded-full font-semibold hover:scale-105 transition-transform">
              Get Started
            </button>
          </div>

          {/* Enterprise */}
          <div className="border-2 border-gray-200 rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Enterprise</h3>
            <div className="text-5xl font-bold text-primary-500 my-5">Custom</div>
            <ul className="text-left space-y-2 text-gray-600 mb-8">
              <li>✓ Unlimited API calls</li>
              <li>✓ Unlimited team members</li>
              <li>✓ Enterprise analytics</li>
              <li>✓ 24/7 dedicated support</li>
              <li>✓ Unlimited storage</li>
              <li>✓ Custom AI models</li>
              <li>✓ SLA guarantee</li>
            </ul>
            <button className="w-full bg-gradient-primary text-white py-3 rounded-full font-semibold hover:scale-105 transition-transform">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-10 max-w-6xl mx-auto bg-gray-50">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Our Services</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong className="text-gray-900">Consulting & Strategy:</strong> Work with our
            experts to develop an AI roadmap aligned with your business goals. We conduct
            comprehensive audits and provide actionable recommendations.
          </p>
          <p>
            <strong className="text-gray-900">Custom Development:</strong> Build bespoke AI
            solutions tailored to your specific use cases. From chatbots to predictive models,
            we handle the entire development lifecycle.
          </p>
          <p>
            <strong className="text-gray-900">Training & Support:</strong> Comprehensive
            onboarding and training for your team, plus ongoing technical support and regular
            optimization sessions.
          </p>
          <p>
            <strong className="text-gray-900">Managed Services:</strong> Let us handle the
            technical complexity while you focus on your core business. Includes monitoring,
            maintenance, and continuous improvement.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-10 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Contact Us</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong className="text-gray-900">📧 Email:</strong> contact@techcorp.com
          </p>
          <p>
            <strong className="text-gray-900">📞 Phone:</strong> +1 (555) 123-4567
          </p>
          <p>
            <strong className="text-gray-900">🏢 Address:</strong> 123 Innovation Drive, San
            Francisco, CA 94102
          </p>
          <p>
            <strong className="text-gray-900">🕐 Business Hours:</strong> Monday - Friday, 9:00
            AM - 6:00 PM PST
          </p>
          <p>
            <strong className="text-gray-900">💬 Live Chat:</strong> Available on our website
            24/7
          </p>
        </div>
      </section>
    </div>
  );
};

export default Website;
