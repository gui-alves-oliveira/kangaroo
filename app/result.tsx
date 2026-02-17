import { Text, View, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ResultScreen() {
  const router = useRouter();
  const { flightTime } = useLocalSearchParams();

  const flightTimeNumber = Number(flightTime) / 1000;
  const heightMeters = (9.81 * flightTimeNumber ** 2) / 8;
  const heightCm = heightMeters * 100;

  const handleNewJump = () => {
    router.push("/");
  };

  return (
    <View className="flex-1 bg-neutral-900 justify-center items-center px-8">
      <Text className="text-white text-2xl font-semibold mb-4">
        Resultado do Salto
      </Text>

      <View className="bg-neutral-950 p-6 rounded-xl w-full items-center mb-6">
        <Text className="text-neutral-400 text-lg mb-2">Duração do salto</Text>
        <Text className="text-white text-3xl font-bold mb-4">
          {flightTimeNumber.toFixed(2)} s
        </Text>

        <Text className="text-neutral-400 text-lg mb-2">Altura estimada</Text>
        <Text className="text-white text-3xl font-bold">
          {heightCm.toFixed(0)} cm
        </Text>
      </View>

      <TouchableOpacity
        onPress={handleNewJump}
        className="bg-violet-500 px-10 py-4 rounded-full"
      >
        <Text className="text-white text-lg font-medium">Novo salto</Text>
      </TouchableOpacity>
    </View>
  );
}
