import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import DollarSvg from "./svg/Dollar";
import RupeeSvg from "./svg/Rupee";

export default function AppGradient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LinearGradient
      colors={["#acd6f3ff", "#f1ebebff"]}
      style={styles.container}
    >
      {/* SVG Currency Backgrounds */}
      <RupeeSvg
        width={180}
        height={180}
        style={[styles.svg, styles.topRight]}
      />

      <DollarSvg
        width={220}
        height={220}
        style={[styles.svg, styles.bottomLeft]}
      />

      <View style={styles.content}>{children}</View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
  },

  svg: {
    position: "absolute",
    opacity: 0.4,       // ⭐ KEY
    color: "#1976D2",    // monochrome theme color
  },

  topRight: {
    top: 40,
    right: -30,
    transform: [{ rotate: "-15deg" }],
  },

  bottomLeft: {
    bottom: 60,
    left: -40,
    transform: [{ rotate: "20deg" }],
  },
});

