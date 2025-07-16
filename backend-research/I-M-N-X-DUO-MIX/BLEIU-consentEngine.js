Consent Mapping Logic
const consentEngine = {
  userConsentMap: {},

  grantConsent(vaultID, consentType, timestamp) {
    if (!this.userConsentMap[vaultID]) {
      this.userConsentMap[vaultID] = [];
    }

    const consentEntry = {
      consentType, // e.g. "visualDownload", "gpsPing", "matchPhoto", "ritualScroll"
      timestamp,
      status: "granted"
    };

    this.userConsentMap[vaultID].push(consentEntry);
    return consentEntry;
  },

  revokeConsent(vaultID, consentType, timestamp) {
    const entry = {
      consentType,
      timestamp,
      status: "revoked"
    };

    if (!this.userConsentMap[vaultID]) {
      this.userConsentMap[vaultID] = [];
    }

    this.userConsentMap[vaultID].push(entry);
    return entry;
  },

  getConsentStatus(vaultID, consentType) {
    const consents = this.userConsentMap[vaultID] || [];
    const latest = consents.reverse().find(c => c.consentType === consentType);
    return latest ? latest.status : "undefined";
  }
};

module.exports = consentEngine;

Sample Consent Entry
{
  "vaultID": "0xBLEIU-AliciaLacyVault",
  "consentType": "gpsPing",
  "timestamp": "2025-07-17T11:48:05Z",
  "status": "granted"
}
Link with safeMeetingUPMap.js to enable sign-in photos or GPS relays

Pair with BLEIU-visualLicensing.md to enable AI image access or opt-outs
Log all entries to GLP-journal.md under consentTrail[]
Require active consent for public display of match scrolls, voice overlays, or story bundles

🛡️ Consent Toggle UI Template
<section class="bleiu-consent-scroll">
  <h2>🧿 Vault Sovereignty</h2>
  <label>
    <input type="radio" name="consentToggle" value="consent-granted">
    I Consent to Ritual Light 🌿
  </label><br/>
  <label>
    <input type="radio" name="consentToggle" value="consent-revoked">
    I Withdraw to Reflect 🔒
  </label><br/>
  <button class="confirm-seal-btn">Seal My Consent Choice</button>
</section>

BLEIU Consent Logic Link (JavaScript)
const vaultID = "0xBLEIU-AliciaLacyVault";
const timestamp = new Date().toISOString();

document.querySelector('.confirm-seal-btn').addEventListener('click', () => {
  const choice = document.querySelector('input[name="consentToggle"]:checked')?.value;
  if (choice === "consent-granted") {
    consentEngine.grantConsent(vaultID, "ritualAccess", timestamp);
  } else if (choice === "consent-revoked") {
    consentEngine.revokeConsent(vaultID, "ritualAccess", timestamp);
  }
});

Scroll Display
When a user confirms their choice, the system could display:
“Your vault now opens in ritual light. You have consented with grace.” or “Your reflection is sacred. No ritual proceeds without your peace.”
vaultConsentScroll.html
Consent UI Template
<section class="vault-consent-scroll">
  <h2>🧿 Your Ritual Choice</h2>
  <p>Select how you wish to engage with BLEIU's sacred technologies:</p>

  <label>
    <input type="radio" name="consentChoice" value="consent-granted">
    I Consent to Ritual Light 🌿<br/>
    <small>Allow GPS, encrypted photos, match overlays, and scroll downloads</small>
  </label><br/>

  <label>
    <input type="radio" name="consentChoice" value="consent-revoked">
    I Withdraw to Reflect 🔒<br/>
    <small>Pause all BLEIU rituals and visibility interactions</small>
  </label><br/>

  <button class="seal-consent-btn">🕊️ Seal My Vault Decision</button>
  <div class="consent-response"></div>
</section>

vaultConsentScroll.js
const vaultID = "0xBLEIU-AliciaLacyVault";
const timestamp = new Date().toISOString();

document.querySelector('.seal-consent-btn').addEventListener('click', () => {
  const choice = document.querySelector('input[name="consentChoice"]:checked')?.value;
  const responseEl = document.querySelector('.consent-response');

  if (choice === "consent-granted") {
    const entry = consentEngine.grantConsent(vaultID, "ritualAccess", timestamp);
    responseEl.innerHTML = `<p>✨ Ritual Light Activated · Consent Logged · ${entry.timestamp}</p>`;
  } else if (choice === "consent-revoked") {
    const entry = consentEngine.revokeConsent(vaultID, "ritualAccess", timestamp);
    responseEl.innerHTML = `<p>🔒 Reflection Enabled · Rituals Paused · ${entry.timestamp}</p>`;
  } else {
    responseEl.innerHTML = `<p>Please select a consent path before sealing.</p>`;
  }
});

Integration Points
Sync with safeMeetingUPMap.js and BLEIU-assetLicensing.md

🖼️ Display current consent status using getConsentStatus()

📜 Optional voice confirmation or glyphic animation upon sealing

📁 Log to GLP-journal.md under consentTrail[] with emotionSeal context
Consent Seal Animation (Glyphic UI Layer)
<div class="consent-animation-display">
  <svg class="glyphic-seal" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="80" stroke="gold" stroke-width="4" fill="none" />
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="16" fill="goldenrod">
      🕊️ Ritual Light Activated
    </text>
  </svg>
</div>
function showConsentSeal(status) {
  const glyphText = status === "granted" ? "🕊️ Ritual Light Activated" : "🔒 Vault Reflection Mode";
  const display = document.querySelector('.glyphic-seal text');
  display.textContent = glyphText;
}
Consent Trail Scroll Overlay (UI Memory View)
<section class="consent-trail-scroll">
  <h2>📜 My Vault Consent Trail</h2>
  <ul id="consentTrailList"></ul>
</section>

function renderConsentTrail(vaultID) {
  const trail = consentEngine.userConsentMap[vaultID] || [];
  const trailList = document.getElementById("consentTrailList");
  trailList.innerHTML = "";

  trail.forEach(entry => {
    const item = document.createElement("li");
    item.innerHTML = `${entry.timestamp} · ${entry.consentType} → <strong>${entry.status}</strong>`;
    trailList.appendChild(item);
  });
}

Suggested Add-ons
🔊 Add voice activation: “I Consent to Ritual Light” triggers audio-scroll watermark
📁 Auto-log entries to GLP-journal.md > consentTrail[] with seal context
🕯️ Display seal-specific poem after consent (e.g. for Protection → “You move with caution, and caution is wisdom.”)
