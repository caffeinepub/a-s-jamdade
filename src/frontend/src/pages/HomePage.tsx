import { useNavigate } from '@tanstack/react-router';
import { Briefcase, Building2, TrendingUp, Calculator } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const services = [
    {
      title: 'Job Loan',
      description: 'Quick personal loans for salaried professionals with competitive interest rates.',
      icon: '/assets/generated/job-loan-icon.dim_128x128.png',
      path: '/job-loan',
      color: 'from-amber-500 to-orange-500',
      IconComponent: Briefcase,
    },
    {
      title: 'Business Loan',
      description: 'Flexible financing solutions to grow your business and achieve your goals.',
      icon: '/assets/generated/business-loan-icon.dim_128x128.png',
      path: '/business-loan',
      color: 'from-emerald-500 to-teal-500',
      IconComponent: Building2,
    },
    {
      title: 'Credit Score Check',
      description: 'Check your credit score instantly and understand your loan eligibility.',
      icon: '/assets/generated/credit-score-icon.dim_128x128.png',
      path: '/credit-score',
      color: 'from-blue-500 to-indigo-500',
      IconComponent: TrendingUp,
    },
    {
      title: 'EMI Calculator',
      description: 'Calculate your monthly installments and plan your loan repayment easily.',
      icon: '/assets/generated/emi-calculator-icon.dim_128x128.png',
      path: '/emi-calculator',
      color: 'from-purple-500 to-pink-500',
      IconComponent: Calculator,
    },
  ];

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-emerald-50 to-slate-100 dark:from-amber-950/30 dark:via-emerald-950/20 dark:to-slate-950" />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Your Trusted Partner in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-emerald-600">
                  Financial Growth
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                A S Jamdade offers comprehensive loan solutions tailored to your needs. Whether you're looking for
                personal loans, business financing, or credit assessment, we're here to help you succeed.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate({ to: '/job-loan' })}
                  className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  Apply for Job Loan
                </button>
                <button
                  onClick={() => navigate({ to: '/business-loan' })}
                  className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  Apply for Business Loan
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1200x400.png"
                alt="Financial Services"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our range of financial services designed to meet your unique needs and help you achieve your goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <button
              key={service.path}
              onClick={() => navigate({ to: service.path })}
              className="group bg-card hover:bg-accent border border-border rounded-2xl p-6 transition-all hover:shadow-xl hover:-translate-y-1 text-left"
            >
              <div className="mb-4">
                <img src={service.icon} alt={service.title} className="w-16 h-16 object-contain" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-amber-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
              <div className="mt-4 text-amber-600 font-medium text-sm flex items-center">
                Learn More
                <svg
                  className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-950/20 dark:to-emerald-950/20 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Why Choose A S Jamdade?</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Quick Approval</h3>
                <p className="text-sm text-muted-foreground">Fast processing and instant decisions on your loan applications.</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto">
                  ₹
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Competitive Rates</h3>
                <p className="text-sm text-muted-foreground">Best interest rates in the market with flexible repayment options.</p>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-4 mx-auto">
                  ★
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Trusted Service</h3>
                <p className="text-sm text-muted-foreground">Years of experience helping customers achieve their financial goals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
