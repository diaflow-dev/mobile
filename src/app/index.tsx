import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.containter_branco}>
        <Text> aqyu</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  containter_branco: {
    width: "300px",
    height: "300px",
    backgroundColor: "#000",
  },
});
