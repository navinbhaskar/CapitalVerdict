import { describe, expect, it } from 'vitest';
import { decodeShare, encodeShare } from '@/lib/shareLink';
import { emergencyFund, type EmergencyInput } from './emergencyFund';
import {
  emergencyExampleForm,
  emergencyShareSchema,
  invalidEmergencyFields,
  toEmergencyInput,
} from './emergencyFundForm';

// ₹50,000 a month for 6 months; ₹1 lakh saved, ₹20,000 added a month; 1 month in savings at
// 2.5%, the rest in an FD at 6.25%; 20% slab plus 4% cess; prices up 6% a year.
const base: EmergencyInput = {
  monthly: 50_000,
  months: 6,
  saved: 100_000,
  monthlyAdd: 20_000,
  instantMonths: 1,
  savingsRate: 0.025,
  fdRate: 0.0625,
  slabRate: 0.2,
  inflation: 0.06,
  cessRate: 0.04,
};
const keep = 1 - 0.2 * 1.04; // 0.792

describe('emergencyFund', () => {
  const r = emergencyFund(base);

  it('the target is spending a month times the months', () => {
    expect(r.target).toBe(300_000);
    expect(r.gap).toBe(200_000);
  });

  it('builds up in 10 months, the same as without interest here', () => {
    // Without interest: 2,00,000 ÷ 20,000 = 10 months exactly.
    expect(r.monthsToTargetNoInterest).toBe(10);
    // With interest: month 9 is about ₹2.82 lakh, month 10 about ₹3.03 lakh.
    expect(r.balanceByMonth[9]).toBeLessThan(300_000);
    expect(r.monthsToTarget).toBe(10);
  });

  it('earns the savings rate after tax, a twelfth a month', () => {
    expect(r.interestByMonth[0]).toBeCloseTo((100_000 * 0.025 * keep) / 12, 9);
    expect(r.balanceByMonth[1]).toBeCloseTo(100_000 + 165 + 20_000, 6);
  });

  it('compares where to keep it, after tax', () => {
    // All in savings: 3,00,000 × 2.5% = 7,500, kept 5,940.
    expect(r.placements.savings.interestKept).toBeCloseTo(5_940, 6);
    // Split: 50,000 at 2.5% + 2,50,000 at 6.25% = 1,250 + 15,625 = 16,875, kept 13,365.
    expect(r.placements.split).toMatchObject({ inSavings: 50_000, inFd: 250_000 });
    expect(r.placements.split.interestKept).toBeCloseTo(13_365, 6);
    // All in an FD: 18,750, kept 14,850.
    expect(r.placements.fd.interestKept).toBeCloseTo(14_850, 6);
  });

  it('sets interest against what 6% price rises take', () => {
    expect(r.inflationCost).toBeCloseTo(18_000, 6);
    expect(r.placements.split.realChange).toBeCloseTo(13_365 - 18_000, 6);
  });

  it('is already there when the savings cover it', () => {
    const done = emergencyFund({ ...base, saved: 400_000 });
    expect(done.gap).toBe(0);
    expect(done.monthsToTarget).toBe(0);
  });

  it('never gets there with nothing added and no interest', () => {
    const stuck = emergencyFund({ ...base, monthlyAdd: 0, savingsRate: 0 });
    expect(stuck.monthsToTarget).toBeNull();
  });

  it('keeps at most the whole fund in savings', () => {
    const r2 = emergencyFund({ ...base, instantMonths: 12 });
    expect(r2.placements.split).toMatchObject({ inSavings: 300_000, inFd: 0 });
  });
});

describe('emergencyFundForm', () => {
  it('starts from the example with the verified rates', () => {
    const f = emergencyExampleForm();
    // SBI: 2.50% savings, 6.25% for a 1-year FD; inflation at the 6% base row.
    expect(f).toMatchObject({ savingsRate: 0.025, fdRate: 0.0625, inflation: 0.06 });
    expect(invalidEmergencyFields(f)).toEqual([]);
    expect(toEmergencyInput(f)).toEqual(base);
  });

  it('wants whole months', () => {
    expect(invalidEmergencyFields({ ...emergencyExampleForm(), months: 4.5 })).toEqual(['months']);
    expect(toEmergencyInput({ ...emergencyExampleForm(), monthly: null })).toBeNull();
  });

  it('round-trips a share link', () => {
    const f = { ...emergencyExampleForm(), monthly: 80_000, months: 9 };
    const back = decodeShare(`?${encodeShare(f, emergencyShareSchema)}`, emergencyShareSchema);
    expect(back).toMatchObject({ monthly: 80_000, months: 9 });
  });
});
