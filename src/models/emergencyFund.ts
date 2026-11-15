/**
 * An emergency fund: how big, how long to build, and where to keep it.
 *
 *   target = essential spending a month × months to cover
 *
 * Building it: what you have now plus a fixed amount each month, in a savings account, earning
 * the savings rate a month (a twelfth of the yearly rate) after tax at your slab rate plus cess.
 * The month the balance reaches the target is the answer; the same without interest shows how much
 * the interest helps.
 *
 * Keeping it: a few months' spending in the savings account, for money the same day, and the rest
 * in a fixed deposit. Compared with all of it in either, by the interest a year after tax, and
 * against what rising prices take off its buying power in a year.
 */

export interface EmergencyInput {
  /** Essential spending a month, ₹. */
  monthly: number;
  /** Months of spending to cover. */
  months: number;
  /** Already set aside, ₹. */
  saved: number;
  /** Added each month until the target is reached, ₹. */
  monthlyAdd: number;
  /** Months of spending kept in the savings account; the rest goes in an FD. */
  instantMonths: number;
  savingsRate: number;
  fdRate: number;
  /** Your slab rate before cess. Interest on both is taxed at it. */
  slabRate: number;
  inflation: number;
  /** For the cess on the tax. */
  cessRate: number;
}

export type Placement = 'savings' | 'split' | 'fd';
export const PLACEMENTS: Placement[] = ['savings', 'split', 'fd'];

export interface PlacementResult {
  inSavings: number;
  inFd: number;
  /** Interest a year before and after tax, ₹. */
  interest: number;
  interestKept: number;
  /** After-tax interest less the buying power prices take off in a year, ₹ (negative: falls behind). */
  realChange: number;
}

export interface EmergencyResult {
  target: number;
  /** Still to save, ₹ (0 once reached). */
  gap: number;
  /** Months to reach the target (0 if there already); null if it is not reached in the horizon. */
  monthsToTarget: number | null;
  monthsToTargetNoInterest: number | null;
  /** Index m = month m (0 … horizon): balance with after-tax interest. */
  balanceByMonth: number[];
  /** Same, without interest. */
  balanceNoInterest: number[];
  /** Index 0 = month 1: interest that month after tax. */
  interestByMonth: number[];
  /** What prices take off the target's buying power in a year, ₹. */
  inflationCost: number;
  placements: Record<Placement, PlacementResult>;
}

/** The build-up is followed for up to this many months. */
export const HORIZON_MONTHS = 120;

function validate(i: EmergencyInput): void {
  if (!(i.monthly > 0)) throw new RangeError('monthly spending must be positive');
  if (!(i.months > 0)) throw new RangeError('months must be positive');
  for (const k of [
    'saved',
    'monthlyAdd',
    'instantMonths',
    'savingsRate',
    'fdRate',
    'inflation',
  ] as const) {
    if (!(i[k] >= 0)) throw new RangeError(`${k} must not be negative`);
  }
  if (!(i.slabRate >= 0 && i.slabRate < 1)) throw new RangeError('slab rate must be 0 to below 1');
}

export function emergencyFund(input: EmergencyInput): EmergencyResult {
  validate(input);
  const target = input.monthly * input.months;
  const keep = 1 - input.slabRate * (1 + input.cessRate);
  const monthlyRate = (input.savingsRate * keep) / 12;

  const balanceByMonth = [input.saved];
  const balanceNoInterest = [input.saved];
  const interestByMonth: number[] = [];
  let reached: number | null = input.saved >= target ? 0 : null;
  let reachedNoInterest: number | null = reached;
  for (let m = 1; m <= HORIZON_MONTHS; m++) {
    const prev = balanceByMonth[m - 1]!;
    const interest = prev * monthlyRate;
    const balance = prev + interest + input.monthlyAdd;
    const plain = balanceNoInterest[m - 1]! + input.monthlyAdd;
    interestByMonth.push(interest);
    balanceByMonth.push(balance);
    balanceNoInterest.push(plain);
    if (reached === null && balance >= target) reached = m;
    if (reachedNoInterest === null && plain >= target) reachedNoInterest = m;
  }

  const inflationCost = target * input.inflation;
  const place = (inSavings: number): PlacementResult => {
    const inFd = target - inSavings;
    const interest = inSavings * input.savingsRate + inFd * input.fdRate;
    const interestKept = interest * keep;
    return { inSavings, inFd, interest, interestKept, realChange: interestKept - inflationCost };
  };

  return {
    target,
    gap: Math.max(0, target - input.saved),
    monthsToTarget: reached,
    monthsToTargetNoInterest: reachedNoInterest,
    balanceByMonth,
    balanceNoInterest,
    interestByMonth,
    inflationCost,
    placements: {
      savings: place(target),
      split: place(Math.min(target, input.monthly * input.instantMonths)),
      fd: place(0),
    },
  };
}
