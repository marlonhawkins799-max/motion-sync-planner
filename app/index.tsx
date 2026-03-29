import { registerRootComponent } from 'expo';
import { ExpoRoot } from 'expo-router';

// Must be exported or registerRootComponent must be called
export function App() {
  // eslint-disable-next-line no-undef
  const ctx = require.context('./app');
  return <ExpoRoot context={ctx} />;
}

registerRootComponent(App);
