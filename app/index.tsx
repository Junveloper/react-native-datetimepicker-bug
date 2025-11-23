import { Container } from 'components/Container';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function Home() {
  return (
    <Container>
      <View className="flex-1 items-center justify-center gap-6">
        <Text className="text-2xl font-semibold text-gray-900">Date Picker</Text>
        <Text className="text-center text-base text-gray-700">
          Open the date form. Select any day in the next month for both. Submit the form. Reopen and
          click on any date component.
        </Text>

        <Pressable
          onPress={() => router.push('/date-modal')}
          className="rounded-xl bg-blue-600 px-6 py-4 shadow-sm">
          <Text className="text-base font-semibold text-white">Open date form</Text>
        </Pressable>
      </View>
    </Container>
  );
}
