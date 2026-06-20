import Auth from "./Auth";
import { useState } from "react";

const LandingPage = () => {
  const [showAuth, setShowAuth] = useState(false);

  const features = [
    {
      title: "Track Every Transaction",
      description: "Record income and expenses with ease, categorize them, and see where your money goes.",
      icon: "💸",
    },
    {
      title: "Visual Insights",
      description: "Beautiful charts help you understand spending patterns and make informed decisions.",
      icon: "📊",
    },
    {
      title: "Cloud Sync",
      description: "Your data syncs across all devices, so your financial records are always up to date.",
      icon: "☁️",
    },
    {
      title: "Recurring Transactions",
      description: "Automatically track recurring income and expenses so you never miss a payment.",
      icon: "🔄",
    },
  ];

  const steps = [
    { number: "01", title: "Sign Up", description: "Create your free account in seconds" },
    { number: "02", title: "Add Transactions", description: "Record your income and expenses" },
    { number: "03", title: "Track Progress", description: "Visualize your financial journey" },
  ];

  if (showAuth) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl">💰</span>
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-white">FlowTrack</span>
            </div>
            <button
              onClick={() => setShowAuth(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              Take Control of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                Your Finances
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              FlowTrack helps you manage your money with powerful expense tracking,
              real-time insights, and cloud sync across all your devices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowAuth(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold text-lg transition"
              >
                Start Tracking Free
              </button>
              <a
                href="#features"
                className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                <p className="text-sm opacity-80 mb-2">Total Balance</p>
                <p className="text-3xl font-bold">$12,458.00</p>
                <p className="text-sm mt-4 opacity-80">↑ 12% from last month</p>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Income</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">$8,240</p>
                <p className="text-sm mt-4 text-gray-500">This month</p>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Expenses</p>
                <p className="text-3xl font-bold text-red-600 dark:text-red-400">$3,182</p>
                <p className="text-sm mt-4 text-gray-500">This month</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {[
                { text: "Monthly Subscription", amount: "-$29.99", type: "expense" },
                { text: "Freelance Payment", amount: "+$1,250.00", type: "income" },
                { text: "Grocery Shopping", amount: "-$156.42", type: "expense" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
                >
                  <span className="text-gray-700 dark:text-gray-200">{item.text}</span>
                  <span
                    className={`font-semibold ${
                      item.type === "income"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Master Your Money
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Powerful features designed to help you understand, track, and optimize your finances.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Start in Three Simple Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Financial Habits?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of users who are taking control of their finances with FlowTrack.
            </p>
            <button
              onClick={() => setShowAuth(true)}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold text-lg transition"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white">💰</span>
            </div>
            <span className="font-bold text-gray-800 dark:text-white">FlowTrack</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © 2026 FlowTrack. Your data is private and secure.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;