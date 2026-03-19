import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import AppearanceScreen from "./screens/AppearanceScreen";

export default function App() {
  return (
    <ThemeProvider>
      <AppearanceScreen />
    </ThemeProvider>
  );
}