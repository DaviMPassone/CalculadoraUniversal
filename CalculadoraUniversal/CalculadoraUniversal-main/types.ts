export enum InterestType {
  COMPOUND = 'composto',
  SIMPLE = 'simples',
}

export enum InstallmentType {
  PRICE = 'price',
  SAC = 'sac',
}

export enum Periodicity {
  MONTHLY = 'mensal',
  YEARLY = 'anual',
}

export interface LoanParams {
  amount: number;
  installments: number;
  rate: number;
  interestType: InterestType;
  installmentType: InstallmentType;
  periodicity: Periodicity;
  firstDate: string;
}

export interface InstallmentResult {
  number: number;
  date: string;
  installmentValue: number;
  amortization: number;
  interest: number;
  balance: number;
}

export interface CalculationResult {
  installments: InstallmentResult[];
  totalPaid: number;
  totalAmortization: number;
  totalInterest: number;
}