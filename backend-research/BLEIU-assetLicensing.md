BLEIU Asset Licensing — Ritual Ownership & Blockchain Compensation
This scroll defines all licensing tiers, ownership conditions, contributor equity, and smart contract logic for BLEIU assets, including glyphic murals, mixes, match posters, voice overlays, story scrolls, and ritual bundles.
🔐 Licensing Tiers
| Tier | Use Case | Ownership | Cost | Token |
|------|----------|-----------|------|-------|
| Tier I | View-only Ritual | Vault access | Free | No |
| Tier II | Personal Download | Full ownership | $10–$25 | Yes |
| Tier III | Poster or Scroll | Printed + digital | $25–$40 | Yes |
| Tier IV | Couple Mix Bundle | Shared license | $6–$10 | Yes |
| Tier V | Public Archive | Visible online | $30–$100 | Yes |
Smart Contract Workflow
Every transaction creates:
- Asset ID + license type
- Timestamp
- Vault user hash
- Contributor royalty split
- Entry to GLP-journal.md
```json
{
  "assetID": "BLEIU-mix-spiralEcho",
  "licenseType": "Tier II — Personal Ritual Download",
  "blockchainTxnHash": "0xA8b34f...9d32",
  "vaultOwner": "0xBLEIUUserVaultID",
  "timestamp": "2025-07-16T11:21:55Z",
  "contributors": ["DJ GroveTone", "GlyphArtist MossThread"]
}

Visual Licensing Notes
Meta AI visuals require payment and permission
Attribution or watermark tracked in BLEIU-visualLicensing.md
Ritual watermark on all assets: “BLEIU Artifact · Commemorative Memory · Owned by You”
Mix Licensing Logic
Mixes trigger royalties per stream or download
Managed via djCompensationLedger.md
Linked to playlists, posters, and memory rituals
Couple Story Scrolls
Linked to coupleStoryScroll.md
Optional Tier III illustrated version with voice overlays
Stored in matchMemory-template.html and emotionalSeals.md
Ritual Visit Licensing
GPS check-ins trigger smart licensing
Integrated with safeMeetingMap.js
Images and voice stamps encrypted to vault only with consent
