/*
 * Sentry Access website configuration.
 *
 * Edit this file before publishing. No secret keys belong here.
 * Creem checkout is created by the keytrack-license Cloudflare Worker.
 *
 * See website/README.md for checkout and deployment details.
 */
window.SENTRY_SITE_CONFIG = {
  brand: 'Sentry Access',
  legalEntity: 'Vybelive LLC',
  contactEmail: 'joshua@sentryaccess.net',
  /** Optional scheduling link for deployment calls. */
  calendlyUrl: '',
  /** Creem checkout endpoint (hosted sessions via the license worker). */
  checkoutEndpoint:
    'https://keytrack-license.joshua-c77.workers.dev/api/creem/checkout',
  /** Creem product keys for each plan. */
  creemProducts: {
    starter: 'sentry_starter',
    pro: 'sentry_pro',

    annualStarter: 'sentry_annual_starter',
    annualPro: 'sentry_annual_pro',
    doorPack: 'sentry_door_pack',
    cameraPack: 'sentry_camera_pack',
  },
  /** Used in the Terms page. Matches the KeyAudit Pro terms. */
  jurisdiction: 'the state in which Vybelive LLC is organized',

  pricing: {
    currency: 'USD',
    starter: 750,
    pro: 1500,
    annualStarter: 150,
    annualPro: 300,
    doorPack: 350,
    cameraPack: 250,
  },

  /**
   * Optional full checkout URLs. Leave blank to create a Creem checkout
   * session through checkoutEndpoint.
   */
  checkoutLinks: {
    starter: '',
    pro: '',
    annualStarter: '',
    annualPro: '',
    doorPack: '',
    cameraPack: '',
  },
}
