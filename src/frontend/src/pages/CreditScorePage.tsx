import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { TrendingUp, AlertCircle } from 'lucide-react';

export default function CreditScorePage() {
  const { actor } = useActor();
  const [formData, setFormData] = useState({
    income: '',
    debt: '',
    jobHistory: '',
  });
  const [creditScore, setCreditScore] = useState<number | null>(null);

  const checkScoreMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      const score = await actor.checkCreditScore(
        BigInt(formData.income),
        BigInt(formData.debt),
        formData.jobHistory
      );
      return Number(score);
    },
    onSuccess: (score) => {
      setCreditScore(score);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkScoreMutation.mutate();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-emerald-600';
    if (score >= 650) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 750) return 'Excellent';
    if (score >= 700) return 'Good';
    if (score >= 650) return 'Fair';
    return 'Needs Improvement';
  };

  const getScorePercentage = (score: number) => {
    return ((score - 300) / (850 - 300)) * 100;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <img src="/assets/generated/credit-score-icon.dim_128x128.png" alt="Credit Score" className="w-16 h-16" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Credit Score Check</h1>
              <p className="text-muted-foreground">Understand your loan eligibility instantly</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
            <h2 className="text-xl font-bold text-foreground mb-6">Enter Your Details</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="income" className="block text-sm font-semibold text-foreground mb-2">
                  Monthly Income (₹) *
                </label>
                <input
                  type="number"
                  id="income"
                  name="income"
                  value={formData.income}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-foreground"
                  placeholder="Enter monthly income"
                />
              </div>

              <div>
                <label htmlFor="debt" className="block text-sm font-semibold text-foreground mb-2">
                  Total Debt (₹) *
                </label>
                <input
                  type="number"
                  id="debt"
                  name="debt"
                  value={formData.debt}
                  onChange={handleChange}
                  required
                  min="0"
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-foreground"
                  placeholder="Enter total debt"
                />
              </div>

              <div>
                <label htmlFor="jobHistory" className="block text-sm font-semibold text-foreground mb-2">
                  Job History *
                </label>
                <select
                  id="jobHistory"
                  name="jobHistory"
                  value={formData.jobHistory}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-foreground"
                >
                  <option value="">Select job history</option>
                  <option value="stable">Stable (3+ years same employer)</option>
                  <option value="recently_changed">Recently Changed (Less than 1 year)</option>
                  <option value="unstable">Unstable (Frequent changes)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={checkScoreMutation.isPending}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-blue-400 disabled:to-indigo-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 disabled:transform-none disabled:cursor-not-allowed"
              >
                {checkScoreMutation.isPending ? 'Calculating...' : 'Check Credit Score'}
              </button>
            </form>
          </div>

          <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
            <h2 className="text-xl font-bold text-foreground mb-6">Your Credit Score</h2>
            {creditScore !== null ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className={`text-6xl font-bold ${getScoreColor(creditScore)} mb-2`}>{creditScore}</div>
                  <div className="text-lg font-semibold text-muted-foreground">{getScoreLabel(creditScore)}</div>
                </div>

                <div className="relative h-4 bg-muted rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500 transition-all duration-1000"
                    style={{ width: `${getScorePercentage(creditScore)}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>300</span>
                  <span>850</span>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                  <h3 className="font-semibold text-foreground mb-2">What does this mean?</h3>
                  <p className="text-sm text-muted-foreground">
                    {creditScore >= 750 && 'Excellent! You qualify for the best loan rates and terms.'}
                    {creditScore >= 700 && creditScore < 750 && 'Good score! You should qualify for most loans with favorable terms.'}
                    {creditScore >= 650 && creditScore < 700 && 'Fair score. You may qualify for loans but with higher interest rates.'}
                    {creditScore < 650 && 'Your score needs improvement. Consider reducing debt and maintaining stable employment.'}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Score Breakdown:</h3>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Score:</span>
                      <span className="font-medium text-foreground">600</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Debt-to-Income Ratio:</span>
                      <span className="font-medium text-foreground">
                        {Number(formData.debt) < Number(formData.income) / 2 ? '+100' : '+0'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Job Stability:</span>
                      <span className="font-medium text-foreground">
                        {formData.jobHistory === 'stable' ? '+50' : formData.jobHistory === 'recently_changed' ? '+25' : '+0'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <TrendingUp className="w-16 h-16 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Fill in your details and click "Check Credit Score" to see your estimated credit score.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-amber-50 dark:bg-amber-950/30 rounded-xl p-6 border border-amber-200 dark:border-amber-800">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground mb-2">Important Note</h3>
              <p className="text-sm text-muted-foreground">
                This is an estimated credit score based on the information provided. Your actual credit score may vary
                based on additional factors such as credit history, payment patterns, and other financial obligations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
