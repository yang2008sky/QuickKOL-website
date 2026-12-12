import { validateContact } from './contact-contract.js';
import { creatorCountryCodes, creatorPlatforms, isCreatorProfileUrl, maxCreatorProfiles } from '../src/creator-profile-fields.js';

const invalid = () => Object.assign(new Error('Check the creator application fields.'), { status: 400 });
const countryNames = new Intl.DisplayNames('en', { type: 'region' });

export function validateCreatorApplication(body) {
  // Use the same contact identity and submission identifiers as the support form.
  const { name, email, requestId, locale } = validateContact({ ...body, topic: 'other', message: 'Creator application' });
  const clean = (key, max, required = false) => {
    const value = body[key] ?? '';
    if (typeof value !== 'string' || value.length > max || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(value)) throw invalid();
    if (required && !value.trim()) throw invalid();
    return value.trim();
  };
  const countryCode = clean('country', 2, true);
  if (!creatorCountryCodes.includes(countryCode)) throw invalid();
  const niche = clean('niche', 160);
  const rates = clean('rates', 200);
  const collaboration = clean('collaboration', 1200);
  if (body.consent !== 'yes' || !Array.isArray(body.profiles) || !body.profiles.length || body.profiles.length > maxCreatorProfiles) throw invalid();
  const seen = new Set();
  const profiles = body.profiles.map(profile => {
    if (!creatorPlatforms.includes(profile?.platform) || typeof profile.url !== 'string') throw invalid();
    const url = profile.url.trim();
    if (!isCreatorProfileUrl(url) || seen.has(url)) throw invalid();
    seen.add(url);
    return { platform: profile.platform, url };
  });
  return { requestId, name, email, country: countryNames.of(countryCode), countryCode, niche, profiles, rates, collaboration, consent: true, locale };
}
