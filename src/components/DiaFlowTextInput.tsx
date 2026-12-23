import { StyleSheet, TextInput, View } from "react-native";

interface DiaFlowTextInputProps {
  children?: React.ReactNode;
  placeholder?: string;
}
export function DiaFlowTextInput({
  placeholder,
  children,
}: DiaFlowTextInputProps) {
  return (
    <View style={styles.input}>
      {children}
      <TextInput style={styles.textInput} placeholder={placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#FBFBFD",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    paddingHorizontal: 10,
    height: 51,
    alignItems: "center",
    flexDirection: "row",
  },
  textInput: {
    flex: 1,
  },
});
