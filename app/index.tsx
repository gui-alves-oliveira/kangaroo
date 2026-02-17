import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MonitorUp } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useVideo } from "./_layout";

const instructions = [
  "Grave o salto de perfil, com a câmera fixa e estável.",
  "Utilize 60 fps ou mais.",
  "Enquadre todo o corpo, garantindo que os pés estejam visíveis.",
  "Salte e aterrisse no mesmo local, evitando flexão excessiva dos joelhos.",
];

export default function HomeScreen() {
  const router = useRouter();
  const { setVideoUri } = useVideo();

  const handleSelectVideo = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      alert("Permissão para acessar a galeria é necessária.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["videos"],
      allowsEditing: false,
      quality: 1,
    });

    if (result.canceled) {
      return;
    }

    const video = result.assets[0];

    setVideoUri(video.uri);

    router.navigate("/player");
  };

  return (
    <View className="h-screen bg-neutral-900">
      <SafeAreaView>
        <View className="px-8 py-4">
          <Text className="text-2xl font-semibold text-white mb-2">
            Análise de Salto Vertical
          </Text>
          <Text className="text-neutral-400 mb-6">
            Selecione um vídeo para calcular a altura do salto.
          </Text>

          {instructions.map((item, index) => (
            <View key={index} className="flex-row items-start mb-3">
              <Text className="mr-2 text-base text-gray-700">•</Text>
              <Text className="flex-1 text-base text-gray-200 leading-6">
                {item}
              </Text>
            </View>
          ))}
        </View>
        <View className="flex p-8">
          <TouchableOpacity
            onPress={handleSelectVideo}
            className="h-40 flex gap-2 items-center justify-center border border-neutral-700 border-dashed rounded"
          >
            <MonitorUp color="#404040" size={40} />
            <Text className="text-white">Carregar video</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}
