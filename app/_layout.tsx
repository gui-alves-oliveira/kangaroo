import "../global.css";

import { Stack } from "expo-router";
import { createContext, useContext, useState } from "react";
import "react-native-reanimated";

type VideContext = {
  videoUri: string;
  setVideoUri: (uri: string) => void;
};

const VideoContext = createContext<VideContext | undefined>(undefined);

export function useVideo() {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error("useVideo must be used within a VideoProvider");
  }
  return context;
}

export default function RootLayout() {
  const [videoUri, setVideoUri] = useState<string>("");

  return (
    <VideoContext.Provider
      value={{
        videoUri: videoUri,
        setVideoUri,
      }}
    >
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="player" options={{ headerShown: false }} />
        <Stack.Screen name="result" options={{ headerShown: false }} />
      </Stack>
    </VideoContext.Provider>
  );
}
