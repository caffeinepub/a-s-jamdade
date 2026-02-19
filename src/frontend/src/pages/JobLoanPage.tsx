import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { Briefcase, CheckCircle2 } from 'lucide-react';

export default function JobLoanPage() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const [formData, setFormData] = useState({
    applicantName: '',
    contactDetails: '',
    employmentInfo: '',
    loanAmount: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.submitJobLoanApplication(
        formData.applicantName,
        formData.contactDetails,
        formData.employmentInfo,
        BigInt(formData.loanAmount)
      );
    },
    onSuccess: () => {
      setSubmitted(true);
      setTimeout(() => {
        navigate({ to: '/' });
      }, 3000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl p-12 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-20 h-20 text-emerald-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">Application Submitted Successfully!</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Thank you for applying for a job loan with A S Jamdade. Our team will review your application and contact
              you shortly.
            </p>
            <p className="text-sm text-muted-foreground">Redirecting to homepage...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <img src="/assets/generated/job-loan-icon.dim_128x128.png" alt="Job Loan" className="w-16 h-16" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Job Loan Application</h1>
              <p className="text-muted-foreground">Quick loans for salaried professionals</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="applicantName" className="block text-sm font-semibold text-foreground mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="applicantName"
                name="applicantName"
                value={formData.applicantName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-foreground"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="contactDetails" className="block text-sm font-semibold text-foreground mb-2">
                Contact Details *
              </label>
              <input
                type="text"
                id="contactDetails"
                name="contactDetails"
                value={formData.contactDetails}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-foreground"
                placeholder="Phone number or email"
              />
            </div>

            <div>
              <label htmlFor="employmentInfo" className="block text-sm font-semibold text-foreground mb-2">
                Employment Information *
              </label>
              <textarea
                id="employmentInfo"
                name="employmentInfo"
                value={formData.employmentInfo}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-foreground resize-none"
                placeholder="Company name, designation, monthly salary, years of experience"
              />
            </div>

            <div>
              <label htmlFor="loanAmount" className="block text-sm font-semibold text-foreground mb-2">
                Loan Amount (₹) *
              </label>
              <input
                type="number"
                id="loanAmount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                required
                min="1"
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-foreground"
                placeholder="Enter loan amount"
              />
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
              <p className="text-sm text-foreground">
                <strong>Note:</strong> All fields are required. Please ensure your information is accurate for faster
                processing.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitMutation.isPending}
              className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 disabled:from-amber-400 disabled:to-amber-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 disabled:transform-none disabled:cursor-not-allowed"
            >
              {submitMutation.isPending ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
