import React, { useState } from "react";
import { StyleSheet, Text, View, Button, TextInput } from "react-native";

export default function HomeScreen() {
  const [firstNum, setFirstNum] = useState("");
  const [secondNum, setSecondNum] = useState("");
  const [result, setResult] = useState(null);

  const toNum = (val) => parseFloat(val) || 0;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Simple Calculator</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="First Number"
        value={firstNum}
        onChangeText={setFirstNum}
      />
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Second Number"
        value={secondNum}
        onChangeText={setSecondNum}
      />

      <View style={styles.buttonRow}>
        <Button title="+" onPress={() => setResult(toNum(firstNum) + toNum(secondNum))} />
        <Button title="-" onPress={() => setResult(toNum(firstNum) - toNum(secondNum))} />
        <Button title="×" onPress={() => setResult(toNum(firstNum) * toNum(secondNum))} />
        <Button
          title="÷"
          onPress={() =>
            setResult(toNum(secondNum) !== 0 ? toNum(firstNum) / toNum(secondNum) : "Error")
          }
        />
      </View>

      <View style={styles.buttonRow}>
        <Button
          title="√ First"
          onPress={() => setResult(Math.sqrt(toNum(firstNum)))}
        />
        <Button
          title="√ Second"
          onPress={() => setResult(Math.sqrt(toNum(secondNum)))}
        />
        <Button title="Reset" onPress={() => { setFirstNum(""); setSecondNum(""); setResult(null); }} />
      </View>

      <Text style={styles.result}>
        {result !== null ? `Result: ${result}` : "Enter numbers and select an operation"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  header: {
    fontSize: 28,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    width: 200,
    marginBottom: 12,
    fontSize: 18,
    padding: 8,
    borderRadius: 5,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    width: "90%",
    maxWidth: 350,
  },
  result: {
    fontSize: 22,
    marginTop: 16,
    fontWeight: "bold",
    color: "#333",
  },
});
