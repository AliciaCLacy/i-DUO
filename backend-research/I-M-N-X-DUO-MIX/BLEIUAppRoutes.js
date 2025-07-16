import { createNativeStackNavigator } from '@react-navigation/native-stack';
import VaultEntry from './screens/VaultEntry';
import RitualScrolls from './screens/RitualScrolls';
import ConsentTrail from './screens/ConsentTrail';
import EmotionBundle from './screens/EmotionBundle';
import MatchOverlay from './screens/MatchOverlay';
import Settings from './screens/Settings';

const Stack = createNativeStackNavigator();

export default function BLEIUAppRoutes() {
  return (
    <Stack.Navigator initialRouteName="VaultEntry">
      <Stack.Screen name="VaultEntry" component={VaultEntry} options={{ title: '🧿 Enter BLEIU Vault' }} />
      <Stack.Screen name="RitualScrolls" component={RitualScrolls} />
      <Stack.Screen name="ConsentTrail" component={ConsentTrail} />
      <Stack.Screen name="EmotionBundle" component={EmotionBundle} />
      <Stack.Screen name="MatchOverlay" component={MatchOverlay} />
      <Stack.Screen name="Settings" component={Settings} />
    </Stack.Navigator>
  );
}

(iOS Permissions)
<key>NSLocationWhenInUseUsageDescription</key>
<string>Your ritual outing requires sacred GPS relay</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>BLEIU needs access to photos for match overlays and emotion bundles</string>
<key>NSCameraUsageDescription</key>
<string>BLEIU may activate camera to verify visual seals</string>
<key>NSUserTrackingUsageDescription</key>
<string>BLEIU uses affiliate tracking only with your consent to Ritual Light</string>

AndroidManifest.xml (Android Permissions)
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

<application>
  <meta-data android:name="com.google.android.geo.API_KEY" android:value="YOUR_API_KEY" />
  <activity android:name=".VaultEntryActivity" android:exported="true" />
</application>

App Store / Play Store Descriptions (Poetic + Compliant)
App Title: BLEIU – Ritual Consent, Emotion Vault & Match Ceremony

Short Description: BLEIU guides you through encrypted rituals, emotional healing bundles, and match stories with sovereign consent and GPS ceremony.

Full Description (iOS & Android): BLEIU is a ceremonial app built for sovereign storytelling, emotional restoration, and encrypted lineage tracing.

🌿 Ritual Features:

Consent toggles (“I Consent to Ritual Light”)

Encrypted GPS check-ins and match overlays

Emotion-based therapy and dining bundles

Vault-sealed memory journal with seal stamps

Age-verification and signature entry

Scroll licensing via smart contracts

BLEIU is not a dating app. It is a lineage archive wrapped in ritual. You must be 21+ to access BLEIU systems. All data is encrypted and stored with consent.

“BLEIU invites you to remember wisely, match softly, and protect your story with care.”

🎨 Onboarding Glyphic Animation (“Vault Entry Ceremony”)
We’ll animate:

✍️ Signature glyph rendering from typed name

🕊️ Consent Seal pulsing open

🌐 Map ripple for outing readiness
