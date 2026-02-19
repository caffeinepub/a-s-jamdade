import { useState, useEffect } from 'react';
import { Calculator, PieChart } from 'lucide-react';

export default function EMICalculatorPage() {
  const [formData, setFormData] = useState({
    loanAmount: '500000',
    interestRate: '10',
    tenure: '60',
  });
  const [emi, setEmi] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  const calculateEMI = () => {
    const principal = parseFloat(formData.loanAmount);
    const annualRate = parseFloat(formData.interestRate);
    const months = parseFloat(formData.tenure);

    if (principal > 0 && annualRate > 0 && months > 0) {
      const monthlyRate = annualRate / 12 / 100;
      const emiValue = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      const totalPaymentValue = emiValue * months;
      const totalInterestValue = totalPaymentValue - principal;

      setEmi(Math.round(emiValue));
      setTotalPayment(Math.round(totalPaymentValue));
      setTotalInterest(Math.round(totalInterestValue));
    } else {
      setEmi(0);
      setTotalPayment(0);
      setTotalInterest(0);
    }
  };

  useEffect(() => {
    calculateEMI();
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const principalPercentage = totalPayment > 0 ? ((parseFloat(formData.loanAmount) / totalPayment) * 100).toFixed(1) : 0;
  const interestPercentage = totalPayment > 0 ? ((totalInterest / totalPayment) * 100).toFixed(1) : 0;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <img src="/assets/generated/emi-calculator-icon.dim_128x128.png" alt="EMI Calculator" className="w-16 h-16" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">EMI Calculator</h1>
              <p className="text-muted-foreground">Plan your loan repayment with ease</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
            <h2 className="text-xl font-bold text-foreground mb-6">Loan Details</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="loanAmount" className="text-sm font-semibold text-foreground">
                    Loan Amount (₹)
                  </label>
                  <span className="text-sm font-bold text-purple-600">₹{parseInt(formData.loanAmount).toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  id="loanAmount"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={handleChange}
                  min="10000"
                  max="10000000"
                  step="10000"
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>₹10K</span>
                  <span>₹1Cr</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="interestRate" className="text-sm font-semibold text-foreground">
                    Interest Rate (% per annum)
                  </label>
                  <span className="text-sm font-bold text-purple-600">{formData.interestRate}%</span>
                </div>
                <input
                  type="range"
                  id="interestRate"
                  name="interestRate"
                  value={formData.interestRate}
                  onChange={handleChange}
                  min="1"
                  max="30"
                  step="0.1"
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1%</span>
                  <span>30%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="tenure" className="text-sm font-semibold text-foreground">
                    Loan Tenure (Months)
                  </label>
                  <span className="text-sm font-bold text-purple-600">
                    {formData.tenure} months ({(parseInt(formData.tenure) / 12).toFixed(1)} years)
                  </span>
                </div>
                <input
                  type="range"
                  id="tenure"
                  name="tenure"
                  value={formData.tenure}
                  onChange={handleChange}
                  min="6"
                  max="360"
                  step="6"
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>6 months</span>
                  <span>30 years</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
            <h2 className="text-xl font-bold text-foreground mb-6">Payment Summary</h2>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
                <div className="text-sm text-muted-foreground mb-1">Monthly EMI</div>
                <div className="text-4xl font-bold text-purple-600">₹{emi.toLocaleString('en-IN')}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-lg p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Principal Amount</div>
                  <div className="text-lg font-bold text-foreground">₹{parseInt(formData.loanAmount).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-background rounded-lg p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Total Interest</div>
                  <div className="text-lg font-bold text-amber-600">₹{totalInterest.toLocaleString('en-IN')}</div>
                </div>
              </div>

              <div className="bg-background rounded-lg p-4 border border-border">
                <div className="text-xs text-muted-foreground mb-1">Total Payment</div>
                <div className="text-2xl font-bold text-foreground">₹{totalPayment.toLocaleString('en-IN')}</div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Payment Breakdown</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Principal</span>
                      <span className="font-semibold text-foreground">{principalPercentage}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                        style={{ width: `${principalPercentage}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Interest</span>
                      <span className="font-semibold text-foreground">{interestPercentage}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                        style={{ width: `${interestPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-purple-50 dark:bg-purple-950/30 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
          <h3 className="font-semibold text-foreground mb-3 flex items-center">
            <Calculator className="w-5 h-5 mr-2 text-purple-600" />
            How EMI is Calculated
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            EMI (Equated Monthly Installment) is calculated using the formula:
          </p>
          <div className="bg-background rounded-lg p-4 font-mono text-sm text-foreground border border-border">
            EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Where P = Principal loan amount, r = Monthly interest rate, n = Number of monthly installments
          </p>
        </div>
      </div>
    </div>
  );
}
