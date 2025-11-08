import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function HelloScreen() {
  return (
    <ScrollView>
      <Text style={styles.text}>Some text</Text>
      <View>
        <Text style={styles.text2}>Some more text</Text>
        <Image
          source={{
            uri: "https://reactnative.dev/docs/assets/p_cat2.png",
          }}
          style={{ width: 200, height: 200 }}
        />
      </View>
      <TextInput
        style={styles.input}
        defaultValue="You can type in me"
        placeholderTextColor="white"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "white",
  },
  text2: {
    color: "white",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    color: "white",
  },
});
