import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { t, type Locale, type MessageKey } from '@/i18n/t';
import { incomeTax } from '@/data';
import { decodeShare, encodeShare, pickKeys } from '@/lib/shareLink';
import { formatINR } from '@/lib/format';
import { formatMoney, formatPercent } from '@/lib/formatTool';
import { formatDuration } from '@/lib/duration';
import { emergencyFund, HORIZON_MONTHS, PLACEMENTS, type Placement } from '@/models/emergencyFund';
import {
  EMERGENCY_EXAMPLE_KEYS,
  EMERGENCY_LIMITS,
  EMERGENCY_MONTHS,
  EMERGENCY_PERCENT,
  emergencyExampleForm,
  emergencyShareSchema,
  invalidEmergencyFields,
  toEmergencyInput,
  type EmergencyForm,
  type EmergencyKey,
} from '@/models/emergencyFundForm';
import CompareBars from '@/components/tool/CompareBars';
import ExampleNote from '@/components/tool/ExampleNote';
import ResultBar from '@/components/tool/ResultBar';
import Tier from '@/components/tool/Tier';
import NumberField from '@/components/tool/NumberField';
import WorkingBlock, { type WorkingRow } from '@/components/tool/WorkingBlock';
import NonMoneyChecklist from '@/components/tool/NonMoneyChecklist';
import ShareLink from '@/components/tool/ShareLink';
import MoreDetail from '@/components/tool/MoreDetail';
import NetPositionChart from '@/components/tool/NetPositionChart';
import MonthlyTable from '@/components/tool/MonthlyTable';

interface Props {
  locale: Locale;
}

const CHECKLIST = [1, 2, 3].map((n) => `emergency.checklist.${n}` as MessageKey);
const MONTHLY_MONEY: EmergencyKey[] = ['monthly', 'monthlyAdd'];

/** How big an emergency fund to keep, how long it takes to build, and where to keep it. */
export default function EmergencyFundTool({ locale }: Props) {
  const [form, setForm] = useState<EmergencyForm>(emergencyExampleForm);
  const [ready, setReady] = useState(false);
  const [shareHref, setShareHref] = useState('');
  const pinned = useRef(new Set<EmergencyKey>());

  const set = (key: EmergencyKey) => (value: number | null) => {
    pinned.current.add(key);
    setForm((f) => ({ ...f, [key]: value }));
  };

  useEffect(() => {
    const fromUrl = decodeShare(window.location.search, emergencyShareSchema);
    for (const key of Object.keys(fromUrl) as EmergencyKey[]) pinned.current.add(key);
    if (Object.keys(fromUrl).length > 0) setForm((f) => ({ ...f, ...fromUrl }));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      const query = encodeShare(pickKeys(form, pinned.current), emergencyShareSchema);
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${query ? `?${query}` : ''}`,
      );
      setShareHref(window.location.href);
    }, 250);
    return () => clearTimeout(timer);
  }, [form, ready]);

  const input = useMemo(() => toEmergencyInput(form), [form]);
  const r = useMemo(() => (input ? emergencyFund(input) : null), [input]);
  const missing = invalidEmergencyFields(form);
  const isExample = EMERGENCY_EXAMPLE_KEYS.some((k) => !pinned.current.has(k));
  const pct = formatPercent;

  const field = (key: EmergencyKey) => (
    <NumberField
      key={key}
      locale={locale}
      name={key}
      label={t(locale, `emergency.in.${key}` as MessageKey)}
      unit={
        EMERGENCY_PERCENT.includes(key)
          ? '%'
          : EMERGENCY_MONTHS.includes(key)
            ? t(locale, 'emergency.unit.months')
            : MONTHLY_MONEY.includes(key)
              ? t(locale, 'emergency.unit.perMonth')
              : '₹'
      }
      note={t(locale, `emergency.note.${key}` as MessageKey)}
      value={form[key]}
      onChange={set(key)}
      example={EMERGENCY_EXAMPLE_KEYS.includes(key) && !pinned.current.has(key)}
      {...EMERGENCY_LIMITS[key]}
      percent={EMERGENCY_PERCENT.includes(key)}
      integer={EMERGENCY_MONTHS.includes(key)}
      layout="row"
    />
  );

  const headline =
    r && input
      ? t(locale, 'emergency.verdict.target', {
          target: formatMoney(r.target),
          time: formatDuration(locale, input.months),
          monthly: formatINR(input.monthly),
        })
      : '';

  const progress = (): string => {
    if (!r || !input) return '';
    if (r.monthsToTarget === 0) return t(locale, 'emergency.progress.done');
    if (r.monthsToTarget === null)
      return t(locale, 'emergency.progress.never', {
        add: formatINR(input.monthlyAdd),
        horizon: formatDuration(locale, HORIZON_MONTHS),
      });
    return t(locale, 'emergency.progress.months', {
      saved: formatMoney(input.saved),
      add: formatINR(input.monthlyAdd),
      time: formatDuration(locale, r.monthsToTarget),
    });
  };

  // Show the build-up to a little past the month the target is reached.
  const shown = r
    ? Math.min(HORIZON_MONTHS, Math.max(12, (r.monthsToTarget ?? HORIZON_MONTHS) + 6))
    : 0;

  const working: WorkingRow[] =
    r && input
      ? [
          {
            label: t(locale, 'emergency.w.target'),
            formula: `${formatINR(input.monthly)} × ${input.months}`,
            value: formatINR(r.target),
          },
          {
            label: t(locale, 'emergency.w.gap'),
            formula: `${formatINR(r.target)} − ${formatINR(input.saved)}`,
            value: formatINR(r.gap),
          },
          {
            label: t(locale, 'emergency.w.time'),
            formula: t(locale, 'emergency.w.timeFormula', {
              add: formatINR(input.monthlyAdd),
              rate: pct(input.savingsRate),
            }),
            value:
              r.monthsToTarget === null
                ? t(locale, 'emergency.w.notReached')
                : formatDuration(locale, r.monthsToTarget),
          },
          {
            label: t(locale, 'emergency.w.split'),
            formula: `${formatINR(r.placements.split.inSavings)} × ${pct(input.savingsRate)} + ${formatINR(r.placements.split.inFd)} × ${pct(input.fdRate)}`,
            value: formatINR(r.placements.split.interest),
          },
          {
            label: t(locale, 'emergency.w.kept'),
            formula: `${formatINR(r.placements.split.interest)} × (1 − ${pct(input.slabRate)} × ${1 + input.cessRate})`,
            value: formatINR(r.placements.split.interestKept),
          },
          {
            label: t(locale, 'emergency.w.inflation'),
            formula: `${formatINR(r.target)} × ${pct(input.inflation)}`,
            value: formatINR(r.inflationCost),
            strong: true,
          },
        ]
      : [];

  const placementName = (p: Placement) =>
    t(locale, `emergency.place.${p}` as MessageKey, {
      time: formatDuration(locale, input?.instantMonths ?? 0),
    });

  return (
    <div>
      <ResultBar locale={locale} headline={headline} />
      <div class="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-10">
        <section aria-labelledby="emergency-inputs-heading">
          <div class="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="emergency-inputs-heading" class="font-display text-2xl font-medium">
              {t(locale, 'inputs.heading')}
            </h2>
            <button
              type="button"
              onClick={() => {
                pinned.current.clear();
                setForm(emergencyExampleForm());
              }}
              class="inline-flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-accent-strong hover:bg-surface"
            >
              {t(locale, 'carFuel.resetExample')}
            </button>
          </div>

          <Tier
            tone="yours"
            title={t(locale, 'emergency.step.yours')}
            hint={t(locale, 'emergency.step.yoursHint')}
          >
            {field('monthly')}
            {field('months')}
            {field('saved')}
            {field('monthlyAdd')}
            {field('instantMonths')}
            {field('slabRate')}
          </Tier>

          <Tier
            tone="check"
            title={t(locale, 'emergency.step.rates')}
            hint={t(locale, 'emergency.step.ratesHint')}
          >
            {field('savingsRate')}
            {field('fdRate')}
            {field('inflation')}
          </Tier>
        </section>

        <div class="order-first lg:sticky lg:top-20 lg:order-none">
          {r && input ? (
            <section
              id="verdict"
              aria-labelledby="emergency-verdict-heading"
              class="band-dark scroll-mt-24 rounded-xl p-5 shadow-raised sm:p-6"
            >
              <p class="text-sm font-medium text-ink-muted">{t(locale, 'verdict.label')}</p>
              <h2
                id="emergency-verdict-heading"
                class="mt-1 font-display text-2xl font-medium tracking-(--tracking-heading)"
                aria-live="polite"
              >
                <span key={headline} class="tick block">
                  {headline}
                </span>
              </h2>
              <p class="mt-2 text-ink-muted">{progress()}</p>
              <CompareBars
                caption={t(locale, 'emergency.compare', { target: formatMoney(r.target) })}
                items={PLACEMENTS.map((p) => ({
                  label: placementName(p),
                  value: r.placements[p].interestKept,
                  display: formatINR(r.placements[p].interestKept),
                  best: p === 'split',
                  note: t(locale, 'emergency.bar.note', {
                    savings: formatINR(r.placements[p].inSavings),
                    fd: formatINR(r.placements[p].inFd),
                  }),
                }))}
              />
              <p class="mt-3 text-sm text-ink-muted">
                {t(locale, 'emergency.inflationLine', {
                  rate: pct(input.inflation),
                  cost: formatINR(r.inflationCost),
                  // A whole percent: the inputs are not precise enough for more.
                  share: pct(
                    r.inflationCost > 0
                      ? Math.round(
                          Math.min(1, r.placements.split.interestKept / r.inflationCost) * 100,
                        ) / 100
                      : 1,
                  ),
                })}
              </p>
              {isExample && (
                <ExampleNote
                  locale={locale}
                  text={t(locale, 'emergency.exampleNote')}
                  inputsId="emergency-inputs-heading"
                />
              )}
            </section>
          ) : (
            <div
              class="rounded-xl border border-dashed border-line-strong p-5 text-ink-muted"
              role="status"
            >
              <p>{t(locale, 'emergency.needInputs')}</p>
              <p class="mt-2 text-sm">{t(locale, 'solar.stillMissing', { n: missing.length })}</p>
            </div>
          )}
          {shareHref && r && (
            <div class="mt-4">
              <ShareLink locale={locale} url={shareHref} headline={headline} />
            </div>
          )}
        </div>
      </div>

      {r && input && (
        <>
          <div class="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 border-t border-line pt-5 lg:grid-cols-2">
            <div class="max-w-xl">
              <WorkingBlock title={t(locale, 'emergency.w.title')} rows={working} />
            </div>
            <NonMoneyChecklist
              locale={locale}
              items={CHECKLIST.map((k) =>
                t(locale, k, {
                  tta: formatINR(incomeTax.deductions.savingsInterest80TTA),
                }),
              )}
            />
          </div>

          {r.gap > 0 && (
            <div class="mt-6 border-t border-line">
              <MoreDetail
                defaultOpen
                title={t(locale, 'emergency.chart.heading')}
                hint={t(locale, 'emergency.chart.hint')}
              >
                <NetPositionChart
                  locale={locale}
                  title={t(locale, 'emergency.chart.title')}
                  netWithInterest={r.balanceByMonth.slice(0, shown + 1).map((b) => b - r.target)}
                  netNoInterest={r.balanceNoInterest.slice(0, shown + 1).map((b) => b - r.target)}
                  breakevenWithInterest={r.monthsToTarget}
                  breakevenNoInterest={r.monthsToTargetNoInterest}
                  labels={{
                    main: t(locale, 'emergency.chart.withInterest'),
                    secondary: t(locale, 'emergency.chart.noInterest'),
                  }}
                />
              </MoreDetail>

              <MoreDetail
                title={t(locale, 'detail.monthly')}
                hint={t(locale, 'detail.monthlyHint')}
              >
                <MonthlyTable
                  locale={locale}
                  csvFilename="capitalverdict-emergency-fund.csv"
                  highlight={r.monthsToTarget ? [r.monthsToTarget] : []}
                  columns={[
                    {
                      label: t(locale, 'emergency.col.added'),
                      values: Array.from({ length: shown }, () => input.monthlyAdd),
                      kind: 'money',
                    },
                    {
                      label: t(locale, 'emergency.col.interest'),
                      values: r.interestByMonth.slice(0, shown),
                      kind: 'money',
                    },
                    {
                      label: t(locale, 'emergency.col.balance'),
                      values: r.balanceByMonth.slice(1, shown + 1),
                      kind: 'money',
                    },
                  ]}
                />
              </MoreDetail>
            </div>
          )}
        </>
      )}
    </div>
  );
}
