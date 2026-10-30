import { useMemo, useState } from "react";

function formatCurrency(value) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(350000);
  const [downPayment, setDownPayment] = useState(70000);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);
  const [propertyTax, setPropertyTax] = useState(300);
  const [insurance, setInsurance] = useState(100);

  const loanAmount = Math.max(homePrice - downPayment, 0);

  const principalAndInterest = useMemo(() => {
    const monthlyRate = rate / 100 / 12;
    const numPayments = termYears * 12;
    if (numPayments <= 0) return 0;
    if (monthlyRate === 0) return loanAmount / numPayments;
    return (
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1)
    );
  }, [loanAmount, rate, termYears]);

  const totalMonthly = principalAndInterest + Number(propertyTax) + Number(insurance);
  const downPaymentPct = homePrice > 0 ? ((downPayment / homePrice) * 100).toFixed(1) : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Mortgage Calculator</h1>
      <p className="mt-2 text-slate-600">
        Estimate your monthly mortgage payment based on loan amount, interest rate, and term.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Home Price">
              <CurrencyInput value={homePrice} onChange={setHomePrice} />
            </Field>
            <Field label={`Down Payment (${downPaymentPct}%)`}>
              <CurrencyInput value={downPayment} onChange={setDownPayment} />
            </Field>
            <Field label="Interest Rate (%)">
              <input
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </Field>
            <Field label="Loan Term">
              <select
                value={termYears}
                onChange={(e) => setTermYears(Number(e.target.value))}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                {[10, 15, 20, 30].map((y) => (
                  <option key={y} value={y}>{y} years</option>
                ))}
              </select>
            </Field>
            <Field label="Monthly Property Tax">
              <CurrencyInput value={propertyTax} onChange={setPropertyTax} />
            </Field>
            <Field label="Monthly Insurance">
              <CurrencyInput value={insurance} onChange={setInsurance} />
            </Field>
          </div>

          <div className="mt-6">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Loan Amount: {formatCurrency(loanAmount)}
            </label>
            <input
              type="range"
              min={0}
              max={homePrice}
              step={1000}
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-brand-600"
              aria-label="Down payment slider"
            />
          </div>
        </div>

        <div className="h-fit rounded-xl bg-brand-700 p-6 text-white shadow-sm">
          <p className="text-sm font-medium text-brand-100">Estimated Monthly Payment</p>
          <p className="mt-1 text-4xl font-extrabold">{formatCurrency(Math.round(totalMonthly))}</p>

          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between border-b border-brand-500/50 pb-2">
              <dt className="text-brand-100">Principal & Interest</dt>
              <dd className="font-semibold">{formatCurrency(Math.round(principalAndInterest))}</dd>
            </div>
            <div className="flex justify-between border-b border-brand-500/50 pb-2">
              <dt className="text-brand-100">Property Tax</dt>
              <dd className="font-semibold">{formatCurrency(Number(propertyTax))}</dd>
            </div>
            <div className="flex justify-between pb-2">
              <dt className="text-brand-100">Home Insurance</dt>
              <dd className="font-semibold">{formatCurrency(Number(insurance))}</dd>
            </div>
          </dl>

          <p className="mt-6 text-xs text-brand-100">
            This estimate is for illustration purposes only and does not constitute a loan offer.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold text-slate-600">{label}</label>
      {children}
    </div>
  );
}

function CurrencyInput({ value, onChange }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
        $
      </span>
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-md border border-slate-300 py-2 pl-7 pr-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />
    </div>
  );
}
