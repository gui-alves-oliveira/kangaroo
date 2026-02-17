import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MonitorUp } from "lucide-react-native";

const instructions = [
  "Grave o salto de perfil, com a câmera fixa e estável.",
  "Utilize 60 fps ou mais.",
  "Enquadre todo o corpo, garantindo que os pés estejam visíveis.",
  "Salte e aterrisse no mesmo local, evitando flexão excessiva dos joelhos.",
];

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <View className="px-8 py-4 bg-neutral-900">
        {instructions.map((item, index) => (
          <View key={index} className="flex-row items-start mb-3">
            <Text className="mr-2 text-base text-gray-700">•</Text>
            <Text className="flex-1 text-base text-gray-200 leading-6">
              {item}
            </Text>
          </View>
        ))}
      </View>
      <View className="flex h-screen bg-neutral-900 p-8">
        <TouchableOpacity className="h-40 flex gap-2 items-center justify-center border border-neutral-700 border-dashed rounded">
          <MonitorUp color="#404040" size={40} />
          <Text className="text-white">Carregar video</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
