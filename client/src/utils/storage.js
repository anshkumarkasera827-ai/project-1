import { DISTRICTS_BY_STATE, STATE_PORTALS } from '../data/services.js';

const STORAGE_KEY = 'docuease_state_v1';

export const DEFAULT_APP_STATE = {
  selectedState: '',
  selectedDistrict: '',
  checkedDocs: {}
};

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_STATE };
    const parsed = JSON.parse(raw);
    return {
      selectedState: typeof parsed.selectedState === 'string' ? parsed.selectedState : '',
      selectedDistrict: typeof parsed.selectedDistrict === 'string' ? parsed.selectedDistrict : '',
      checkedDocs: parsed.checkedDocs && typeof parsed.checkedDocs === 'object' ? parsed.checkedDocs : {}
    };
  } catch {
    return { ...DEFAULT_APP_STATE };
  }
}

export function saveAppState(nextState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage errors in private/restricted modes.
  }
}

export function normalizeLocation(stateName, districtName = '') {
  const safeState = stateName || '';
  const validDistricts = DISTRICTS_BY_STATE[safeState] || [];
  const safeDistrict = validDistricts.includes(districtName) ? districtName : '';
  return { selectedState: safeState, selectedDistrict: safeDistrict };
}

export function resolvePortalInfo(service, selectedState, selectedDistrict) {
  if (service.isStatePortal && selectedState && STATE_PORTALS[selectedState]) {
    const sp = STATE_PORTALS[selectedState];
    const loc = selectedDistrict ? `${selectedDistrict}, ${selectedState}` : selectedState;
    return {
      name: sp.name,
      url: sp.url,
      note: `Showing state-specific portal for ${loc}. Always verify district-level forms and fees on ${sp.name} before paying.`
    };
  }
  if (service.isStatePortal) {
    return {
      name: service.portalName,
      url: service.portalUrl,
      note: 'Select your State & District to see your state e-District portal directly, or browse via the National Government Services directory.'
    };
  }
  return {
    name: service.portalName,
    url: service.portalUrl,
    note: `Official national portal for ${service.title}. Avoid unverified third-party agent websites.`
  };
}
