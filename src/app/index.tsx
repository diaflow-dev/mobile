import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { DiaFlowTextInput } from "@/components/DiaFlowTextInput";
import { Manrope_400Regular } from "@expo-google-fonts/manrope/400Regular";
import { Manrope_700Bold } from "@expo-google-fonts/manrope/700Bold";
import { useFonts } from "expo-font";
import { Book, KeyRound } from "lucide-react-native";

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View>
        <Text>Carregando fonte..</Text>
      </View>
    );
  }
  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.containter_branco}>
          <Text style={[styles.text, styles.text_sm, styles.text_title]}>
            Entre na sua conta
          </Text>

          <Text style={styles.span}>
            Use sua matrícula e senha para acessar.
          </Text>

          <View style={{ marginTop: 20, gap: 10 }}>
            <DiaFlowTextInput placeholder="Matrícula">
              <Book size={20} />
            </DiaFlowTextInput>
            <DiaFlowTextInput placeholder="Senha">
              <KeyRound size={20} />
            </DiaFlowTextInput>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingTop: 20,
    paddingBottom: 30,
  },
  containter_branco: {
    width: "90%",
    height: "50%",
    backgroundColor: "white",
    borderRadius: 12,
    borderColor: "#E6E4EE",
    borderWidth: 1,
    elevation: 3,
    padding: 27,
  },
  text: {
    fontFamily: "Manrope_400Regular",
  },

  text_sm: {
    fontWeight: "600",
  },

  text_title: {
    fontSize: 20,
    color: "#202033",
  },

  span: {
    color: "#9A97A4",
    fontSize: 12,
  },
});
