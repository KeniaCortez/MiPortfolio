import { useWindowDimensions, ViewStyle } from "react-native";

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();

  const isSmall = width < 600;
  const isMedium = width >= 600 && width < 1024;
  const isLarge = width >= 1024;

  const numColumns = isLarge ? 3 : isMedium ? 2 : 1;
  const projectCardWidth: `${number}%` = isLarge
    ? "32%"
    : isMedium
    ? "48.5%"
    : "100%";
  const containerMaxWidth = isLarge ? 1400 : isMedium ? 960 : 600;
  const horizontalPadding = isSmall ? 15 : 24;

  // Estilo reutilizable para centrar y dar padding lateral a cada sección
  const sectionContainerStyle: ViewStyle = {
    maxWidth: containerMaxWidth,
    alignSelf: "center",
    width: "100%",
    paddingHorizontal: horizontalPadding,
  };

  return {
    width,
    height,
    isSmall,
    isMedium,
    isLarge,
    numColumns,
    projectCardWidth,
    containerMaxWidth,
    horizontalPadding,
    sectionContainerStyle,
  };
}