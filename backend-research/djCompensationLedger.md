BLEIU Spins Ledger & Artist Compensation Archive
This scroll defines the backend ritual logic for tracking playlist spins, mix engagement, genre resonance, and compensation for DJs and artists who contribute to BLEIU healing soundstreams.
Data Schema Overview
| Field | Description |
|-------|-------------|
| `mixID` | Unique mix identifier (linked to memoryMixes.md) |
| `artistName` | Name or alias of DJ / producer |
| `genreTag` | Genre linked to mix (e.g. ambient, ancestral, jazz) |
| `glyphLink` | Emotional glyph theme connected to mix |
| `numSpins` | Count of user engagements / mix playbacks |
| `affiliateTrack` | Platform ID with referral tags |
| `compensationStatus` | Paid · Pending · Gifted · Licensed |
| `visualIntegration` | Connected visual glyph or mural |
| `matchRitualUsage` | Flag for inclusion in dual rituals |
| `archiveTimestamp` | Date of log entry |
Sample Entry
```json
{
  "mixID": "BLEIU-echo-blend-001",
  "artistName": "DJ GroveTone",
  "genreTag": "ambient",
  "glyphLink": "Echo Entry",
  "numSpins": 2381,
  "affiliateTrack": "https://spotify.com/track/abc123?affiliateID=BLEIU",
  "compensationStatus": "Pending",
  "visualIntegration": "fractal_moss_loop.png",
  "matchRitualUsage": true,
  "archiveTimestamp": "2025-07-16T08:00:00Z"
}
