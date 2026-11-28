import { useTheme } from "./ThemeContext";
import PixelSnow from "./PixelSnow";

export default function AmbientMotion({ paused }) {
  const { theme } = useTheme();

  return (
    <PixelSnow
      data-ambient-motion
      data-pixel-snow
      aria-hidden="true"
      className="ambient-motion"
      color={theme === "dark" ? "#ffdc32" : "#c51f2f"}
      variant="snowflake"
      density={0.25}
      speed={0.35}
      pixelSize={3}
      brightness={0.9}
      glow={0.25}
      opacity={0.45}
      lightMode
      paused={paused}
    />
  );
}
