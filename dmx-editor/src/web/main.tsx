import "@mantine/core/styles.css";
import { createTheme, MantineProvider } from "@mantine/core";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const theme = createTheme({
  fontFamily: "var(--body)",
  headings: { fontFamily: "var(--heading)" },
  primaryColor: "pink",
  autoContrast: true,
  respectReducedMotion: true,
  colors: {
    dark: ["#fff7f2", "#ddd6ee", "#bbb6cd", "#9189a3", "#504760", "#41394e", "#272338", "#191725", "#12101c", "#0c0b13"],
    // Keep Mantine’s dark-mode shade 8 for filled controls so status colours retain their usual contrast.
    pink: ["#fff0fb", "#ffe1f7", "#ffc3ee", "#ffabe9", "#ff9ee8", "#ff96e6", "#ff89e3", "#ff81e0", "#ff79df", "#ef5dcb"],
  },
});

createRoot(document.getElementById("root")!).render(
  <MantineProvider forceColorScheme="dark" theme={theme}>
    <App />
  </MantineProvider>,
);
