import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen
        name="date-modal"
        options={{ presentation: 'modal', title: 'Date range' }}
      />
    </Stack>
  );
}
