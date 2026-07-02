import { CalculationResult, InstallmentResult, InstallmentType, InterestType, LoanParams, Periodicity } from '../types';

export const calculateLoan = (params: LoanParams): CalculationResult => {
  const { amount, installments, rate, interestType, installmentType, periodicity, firstDate } = params;
  
  const results: InstallmentResult[] = [];
  const decimalRate = rate / 100;
  
  let currentBalance = amount;
  let totalPaid = 0;
  let totalAmortization = 0;
  let totalInterest = 0;

  const startDate = new Date(firstDate);
  // Handle timezone offset issues by treating the input date string as local time
  const [year, month, day] = firstDate.split('-').map(Number);
  startDate.setFullYear(year, month - 1, day);

  for (let i = 1; i <= installments; i++) {
    let installmentValue = 0;
    let amortization = 0;
    let interest = 0;

    if (interestType === InterestType.COMPOUND) {
      if (installmentType === InstallmentType.PRICE) {
        // Price Table Formula
        installmentValue = amount * (decimalRate * Math.pow(1 + decimalRate, installments)) / (Math.pow(1 + decimalRate, installments) - 1);
        interest = currentBalance * decimalRate;
        amortization = installmentValue - interest;
      } else if (installmentType === InstallmentType.SAC) {
        // SAC Formula
        amortization = amount / installments;
        interest = currentBalance * decimalRate;
        installmentValue = amortization + interest;
      }
    } else if (interestType === InterestType.SIMPLE) {
      // Simple Interest Logic from original code
      const totalSimpleInterest = amount * decimalRate * installments;
      installmentValue = (amount + totalSimpleInterest) / installments;
      interest = amount * decimalRate;
      amortization = installmentValue - interest;
    }

    currentBalance -= amortization;
    
    // Prevent negative zero or tiny precision errors
    if (currentBalance < 0.01) currentBalance = 0;

    // Date Calculation
    const installmentDate = new Date(year, month - 1, day); // Reset to base
    if (periodicity === Periodicity.MONTHLY) {
      installmentDate.setMonth(installmentDate.getMonth() + i - 1);
    } else {
      installmentDate.setFullYear(installmentDate.getFullYear() + i - 1);
    }

    results.push({
      number: i,
      date: installmentDate.toLocaleDateString('pt-BR'),
      installmentValue,
      amortization,
      interest,
      balance: currentBalance,
    });

    totalPaid += installmentValue;
    totalAmortization += amortization;
    totalInterest += interest;
  }

  return {
    installments: results,
    totalPaid,
    totalAmortization,
    totalInterest,
  };
};