/**
 * The emergency fund form. Spending, savings and the months to cover are the visitor's own, so
 * they start as ILLUSTRATIVE EXAMPLES. The savings and FD rates start at SBI's verified rates
 * and inflation at the scenario table's base row.
 */
import { defaults, incomeTax } from '@/data';
import type { ShareSchema } from '@/lib/shareLink';
import type { EmergencyInput } from './emergencyFund';

export type EmergencyKey = Exclude<keyof EmergencyInput, 'cessRate'>;
export type EmergencyForm = Record<EmergencyKey, number | null>;

const MONEY = { min: 0, max: 10_00_00_000 };
export const EMERGENCY_LIMITS: Record<EmergencyKey, { min: number; max: number }> = {
  monthly: { min: 1, max: MONEY.max },
  months: { min: 1, max: 36 },
  saved: MONEY,
  monthlyAdd: MONEY,
  instantMonths: { min: 0, max: 36 },
  savingsRate: { min: 0, max: 0.2 },
  fdRate: { min: 0, max: 0.2 },
  slabRate: { min: 0, max: 0.3 },
  inflation: { min: 0, max: 0.2 },
};

export const EMERGENCY_PERCENT: EmergencyKey[] = ['savingsRate', 'fdRate', 'slabRate', 'inflation'];
export const EMERGENCY_MONTHS: EmergencyKey[] = ['months', 'instantMonths'];

/** Example figures, not anyone's. */
export const EMERGENCY_EXAMPLE = {
  monthly: 50_000,
  months: 6,
  saved: 1_00_000,
  monthlyAdd: 20_000,
  instantMonths: 1,
  slabRate: 0.2,
} as const;
export const EMERGENCY_EXAMPLE_KEYS = Object.keys(EMERGENCY_EXAMPLE) as EmergencyKey[];

const ga = defaults.globalAssumptions;
const verified = (r: { value: number | null; status: string }) =>
  r.status === 'verified' ? r.value : null;

export const emergencyExampleForm = (): EmergencyForm => ({
  ...EMERGENCY_EXAMPLE,
  savingsRate: verified(ga.savingsRate),
  fdRate: verified(ga.fdRate),
  inflation: defaults.scenarioVariables.inflation.values.base,
});

export function invalidEmergencyFields(form: EmergencyForm): EmergencyKey[] {
  return (Object.keys(EMERGENCY_LIMITS) as EmergencyKey[]).filter((key) => {
    const v = form[key];
    if (v === null || !Number.isFinite(v)) return true;
    const { min, max } = EMERGENCY_LIMITS[key];
    if (v < min || v > max) return true;
    return EMERGENCY_MONTHS.includes(key) && !Number.isInteger(v);
  });
}

export function toEmergencyInput(form: EmergencyForm): EmergencyInput | null {
  if (invalidEmergencyFields(form).length > 0) return null;
  return { ...(form as Record<EmergencyKey, number>), cessRate: incomeTax.cessRate };
}

const PARAMS: Record<EmergencyKey, string> = {
  monthly: 'm',
  months: 'n',
  saved: 's',
  monthlyAdd: 'a',
  instantMonths: 'i',
  savingsRate: 'sr',
  fdRate: 'fd',
  slabRate: 't',
  inflation: 'inf',
};

export const emergencyShareSchema = Object.fromEntries(
  (Object.keys(EMERGENCY_LIMITS) as EmergencyKey[]).map((k) => [
    k,
    {
      param: PARAMS[k],
      type: 'number' as const,
      ...EMERGENCY_LIMITS[k],
      integer: EMERGENCY_MONTHS.includes(k),
    },
  ]),
) as ShareSchema<EmergencyForm>;
