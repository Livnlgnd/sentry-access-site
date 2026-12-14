const CREEM_API = 'https://keytrack-license.joshua-c77.workers.dev/api/creem/sentry/license'
const POLAR_API = 'https://keytrack-license.joshua-c77.workers.dev/api/polar/sentry/license'
const form = document.getElementById('license-form')
const checkoutInput = document.getElementById('checkout-id')
const companyInput = document.getElementById('company')
const siteInput = document.getElementById('site-id')
const currentInput = document.getElementById('current-license')
const submitButton = document.getElementById('submit-button')
const statusBox = document.getElementById('status')
const result = document.getElementById('result')
const resultSummary = document.getElementById('result-summary')
const download = document.getElementById('download-license')
const params = new URLSearchParams(window.location.search)
const checkoutFromUrl = params.get('checkout_id') || ''
if (checkoutFromUrl) checkoutInput.value = checkoutFromUrl

function setStatus(message, tone) {
  statusBox.textContent = message
  statusBox.dataset.state = tone || ''
}

async function requestLicense() {
  const checkoutId = checkoutInput.value.trim()
  const isPolar = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(checkoutId)
  if (!isPolar && !/^ch_/.test(checkoutId)) {
    setStatus('Enter the Polar checkout ID from your receipt.', 'error')
    return
  }
  submitButton.disabled = true
  submitButton.textContent = 'Generating…'
  setStatus('Checking payment and signing your license…', 'loading')
  try {
    const response = await fetch(isPolar ? POLAR_API : CREEM_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        checkout_id: checkoutId,
        company: companyInput.value.trim(),
        site_id: siteInput.value.trim(),
        current_license: currentInput.value.trim(),
      }),
    })
    const payload = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(payload.error || 'The license could not be issued.')
    const blob = new Blob([payload.licenseText], { type: 'application/json' })
    download.href = URL.createObjectURL(blob)
    download.download = payload.fileName || 'sentry-access.lic'
    resultSummary.textContent =
      payload.customer +
      ' · ' +
      payload.tier +
      ' · ' +
      payload.maxDoors +
      ' doors · ' +
      payload.maxKiosks +
      ' kiosks · ' +
      payload.maxCameras +
      ' cameras' +
      (payload.supportUntil
        ? ' · support until ' + new Date(payload.supportUntil).toLocaleDateString()
        : '')
    result.hidden = false
    setStatus('License ready. Download the .lic file below.', 'success')
    download.focus()
  } catch (error) {
    setStatus(error instanceof Error ? error.message : 'The license could not be issued.', 'error')
  } finally {
    submitButton.disabled = false
    submitButton.textContent = 'Get my license'
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  void requestLicense()
})

if (checkoutFromUrl) {
  setStatus('Payment received. Generating your license…', 'loading')
  void requestLicense()
}
