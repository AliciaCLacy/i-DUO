BLEIU Music Library Sources & Licensing Framework
This scroll documents how BLEIU ethically sources music, secures playback licensing, embeds affiliate references, and blends visuals with each healing thread.
Affiliate Link Integration
BLEIU generates non-visible backend tags for each track:
- 🔗 Spotify affiliate ID or artist profile
- 💰 Apple Music or Bandcamp links with referral tracking
- 🎧 YouTube Music preview with embedded track metadata
Links are stored in:
- `playlistThreads.md` per genre and mix title
- `GLP-journal.md` under “Mix Memory Entry”
- `memoryMixes.md` inside track arrays
Licensing Compliance Ritual
BLEIU includes:
| Type | License Logic |
|------|----------------|
| Personal Use | BLEIU uses streaming preview links with platform compliance (Spotify, Apple, YouTube) |
| Commercial / Public Mix | Licensed tracks sourced via Epidemic Sound, Artlist, or Label Agreements |
| Ancestral Sound Ritual | Tracks tagged with cultural origin, remix approval, and embed consent |
Track metadata field (in JSON or JS object):
```json
{
  "trackName": "Echo Entry Blend",
  "source": "Spotify",
  "affiliateLink": "https://open.spotify.com/track/xyz?affiliateID=BLEIU",
  "licenseType": "stream-preview",
  "visualArt": "fractal_moss_glyph.png",
  "artistConsent": true
}
