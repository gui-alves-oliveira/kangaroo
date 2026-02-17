import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useVideo } from "./_layout";
import { Video } from "expo-av";
import { useRef, useState } from "react";
import { Pause, Play, StepBack, StepForward, X } from "lucide-react-native";
import { useRouter } from "expo-router";

const FRAME_STEP = 16;

function msToMinSecMs(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const remainingMsAfterMinutes = ms % 60000;
  const seconds = Math.floor(remainingMsAfterMinutes / 1000);
  const milliseconds = remainingMsAfterMinutes % 1000;
  const formattedSeconds = seconds.toString().padStart(2, "0");
  const formattedMs = milliseconds.toString().padStart(3, "0");

  return `${minutes}:${formattedSeconds}:${formattedMs}`;
}

export default function PlayerScreen() {
  const router = useRouter();
  const { videoUri } = useVideo();

  const videoRef = useRef<Video>(null);
  const [videoStatus, setVideoStatus] = useState<any>({
    isPlaying: false,
  });

  const [takeoff, setTakeoff] = useState(null);
  const [landing, setLanding] = useState(null);

  const handleToggleVideoPlay = async () => {
    if (!videoRef.current) return;

    if (videoStatus.isPlaying) {
      await videoRef.current.pauseAsync();
    } else {
      await videoRef.current.playAsync();
    }
  };

  const handleMoveToNextFrame = async () => {
    if (!videoRef.current || !videoStatus.isLoaded) {
      return;
    }

    const newPosition = videoStatus.positionMillis + FRAME_STEP;
    await videoRef.current.setPositionAsync(newPosition);
  };
  const handleMoveToPreviousFrame = async () => {
    if (!videoRef.current || !videoStatus.isLoaded) {
      return;
    }

    const newPosition = Math.max(0, videoStatus.positionMillis - FRAME_STEP);
    await videoRef.current.setPositionAsync(newPosition);
  };

  const handleMarkTakeoff = () => {
    if (videoStatus.isLoaded) {
      setTakeoff(videoStatus.positionMillis);
    }
  };

  const handleMarkLanding = () => {
    if (videoStatus.isLoaded) {
      setLanding(videoStatus.positionMillis);
    }
  };

  const handleCalculate = () => {
    router.navigate({
      pathname: "/result",
      params: {
        flightTime: Number(landing) - Number(takeoff),
      },
    });
  };

  return (
    <View className="flex h-screen bg-neutral-900">
      <SafeAreaView className="flex flex-auto">
        <View className="flex justify-center items-center">
          <Video
            style={{ height: "83%", width: "100%", aspectRatio: 9 / 16 }}
            source={{ uri: videoUri }}
            ref={videoRef}
            isLooping={true}
            onPlaybackStatusUpdate={(status) => setVideoStatus(status)}
          />
        </View>

        <View className="flex gap-2 px-8">
          <View className="flex flex-row items-center gap-6 px-2 bg-neutral-950 rounded-full h-20">
            <View className="flex flex-auto flex-row gap-1 bg-neutral-900 rounded-full h-16 items-center">
              <TouchableOpacity
                onPress={handleMoveToPreviousFrame}
                className="flex items-center  h-12  justify-center flex-auto"
              >
                <StepBack color="#ffffff" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleToggleVideoPlay}
                className="flex items-center  h-12  justify-center flex-auto"
              >
                {videoStatus.isPlaying ? (
                  <Pause color="#ffffff" />
                ) : (
                  <Play color="#ffffff" />
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleMoveToNextFrame}
                className="flex items-center  h-12  justify-center flex-auto"
              >
                <StepForward color="#ffffff" />
              </TouchableOpacity>
            </View>

            {!takeoff && (
              <TouchableOpacity
                onPress={handleMarkTakeoff}
                className="bg-violet-500 h-16 px-10 flex items-center justify-center rounded-full"
              >
                <Text className="text-lg text-white text-center">
                  Decolagem
                </Text>
              </TouchableOpacity>
            )}

            {takeoff && !landing && (
              <TouchableOpacity
                onPress={handleMarkLanding}
                className="bg-violet-500 h-16 px-10 flex items-center justify-center rounded-full"
              >
                <Text className="text-lg text-white text-center">
                  Aterrisagem
                </Text>
              </TouchableOpacity>
            )}

            {takeoff && landing && (
              <TouchableOpacity
                onPress={handleCalculate}
                className="bg-violet-500 h-16 px-10 flex items-center justify-center rounded-full"
              >
                <Text className="text-lg text-white text-center">Calcular</Text>
              </TouchableOpacity>
            )}
          </View>

          <View className="flex flex-row h-12 gap-4">
            {takeoff && (
              <View className="flex-auto items-center inline-flex flex-row bg-neutral-800 h-10 rounded-full">
                <Text className="text-neutral-600 text-center flex-auto">
                  {msToMinSecMs(takeoff)}
                </Text>
                <TouchableOpacity
                  className="size-10 flex justify-center items-center"
                  onPress={() => setTakeoff(null)}
                >
                  <X color="#525252" />
                </TouchableOpacity>
              </View>
            )}

            {landing && (
              <View className="flex-auto items-center inline-flex flex-row bg-neutral-800 h-10 rounded-full">
                <Text className="text-neutral-600 text-center flex-auto">
                  {msToMinSecMs(landing)}
                </Text>
                <TouchableOpacity
                  className="size-10 flex justify-center items-center"
                  onPress={() => setLanding(null)}
                >
                  <X color="#525252" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
