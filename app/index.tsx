import { Container } from 'components/Container';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function Home() {
  return (
    <Container>
      <View className="flex-1 items-center justify-center gap-6">
        <Text className="text-2xl font-semibold text-gray-900">Date picker demo</Text>
        <Text className="text-center text-base text-gray-700">
          Open the modal to pick a start and end date using React Hook Form, Zod, and NativeWind.
        </Text>

        <Pressable
          onPress={() => router.push('/date-modal')}
          className="rounded-xl bg-blue-600 px-6 py-4 shadow-sm"
        >
          <Text className="text-base font-semibold text-white">Open date form</Text>
        </Pressable>
      </View>
    </Container>
  );
}
