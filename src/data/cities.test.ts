import { describe, expect, it } from 'vitest';
import {
  solarSubsidyFor,
  stateOfCity,
  tariffFor,
  verifiedCityIds,
  verifiedFuelPrices,
} from './index';

describe('cities offered', () => {
  it('only cities with both prices verified can be chosen', () => {
    expect([...verifiedCityIds].sort()).toEqual(
      [
        'ahmedabad',
        'bengaluru',
        'chennai',
        'delhi',
        'hyderabad',
        'kolkata',
        'lucknow',
        'mumbai',
        'pune',
      ].sort(),
    );
  });

  it('Bengaluru and Chennai carry the CNG prices from their distributors', () => {
    // GAIL Gas from 1 Nov 2026; Torrent Gas from 29 Nov 2026.
    expect(verifiedFuelPrices('bengaluru')).toEqual({ petrol: 111.68, cng: 99 });
    expect(verifiedFuelPrices('chennai')).toEqual({ petrol: 107.76, cng: 101.5 });
  });

  it('the metros carry the prices from their sources', () => {
    expect(verifiedFuelPrices('mumbai')).toEqual({ petrol: 111.21, cng: 91.5 });
    expect(verifiedFuelPrices('hyderabad')).toEqual({ petrol: 116.15, cng: 116.5 });
  });

  it('a state without a tariff or solar data falls back to the visitor entering them', () => {
    expect(stateOfCity('pune')).toBe('MH');
    expect(tariffFor('MH')).toBeNull();
    expect(solarSubsidyFor('MH', 3)).toBeNull();
    expect(tariffFor('DL')).not.toBeNull();
  });
});
