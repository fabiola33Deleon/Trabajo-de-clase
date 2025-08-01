import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
} from "react-native";

export default function App() {
  // Estados para manejar los números y el resultado
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState("Esperando cálculo...");

 
  const calcular = (operacion) => {
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);

    if (isNaN(num1) || isNaN(num2)) {
      setResultado("Error: Números inválidos");
      return;
    }

    let result;
    switch (operacion) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        if (num2 === 0) {
          setResultado("Error: División por cero");
          return;
        }
        result = num1 / num2;
        break;
    }

    setResultado(
      `${num1} ${operacion} ${num2} = ${result
        .toFixed(2)
        .replace(/\.00$/, "")}`
    );
  };

  // Limpia los inputs y reinicia el resultado
  const limpiar = () => {
    setNumero1("");
    setNumero2("");
    setResultado("Esperando cálculo...");
  };

  return (
    // Fondo marino con la imagen proporcionada
    <ImageBackground
      source={{
        uri: "https://i.pinimg.com/736x/f2/aa/30/f2aa30ef7c9a667b680473441672100c.jpg",
      }}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Capa translúcida encima de la imagen para que el contenido se lea bien */}
      <View style={styles.overlay}>
        <StatusBar style="light" />

        <View style={styles.calculadora}>
          <Text style={styles.titulo}>🐢 CALCULADORA MARINA 🐚</Text>

          <View style={styles.inputSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Primer Número:</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                value={numero1}
                onChangeText={setNumero1}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Segundo Número:</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                value={numero2}
                onChangeText={setNumero2}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>RESULTADO</Text>
            <Text style={styles.resultado}>{resultado}</Text>
          </View>

          <View style={styles.buttonSection}>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.addButton]}
                onPress={() => calcular("+")}
              >
                <Text style={styles.buttonText}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.subtractButton]}
                onPress={() => calcular("-")}
              >
                <Text style={styles.buttonText}>-</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.multiplyButton]}
                onPress={() => calcular("*")}
              >
                <Text style={styles.buttonText}>×</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.divideButton]}
                onPress={() => calcular("/")}
              >
                <Text style={styles.buttonText}>÷</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.clearButton} onPress={limpiar}>
              <Text style={styles.clearText}>LIMPIAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.75)", 
    padding: 20,
    justifyContent: "center",
  },
  calculadora: {
    backgroundColor: "#d0f0f7", 
    borderRadius: 20,
    padding: 25,
    borderWidth: 2,
    borderColor: "#63c5da", 
    shadowColor: "#00bfff",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#007ea7", 
    textAlign: "center",
    marginBottom: 10,
    fontFamily: "monospace",
    letterSpacing: 1,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: "#007ea7",
    fontWeight: "bold",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    fontSize: 18,
    color: "#333",
    borderWidth: 2,
    borderColor: "#00bcd4",
    textAlign: "center",
  },
  resultBox: {
    backgroundColor: "#b2ebf2", 
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    borderWidth: 2,
    borderColor: "#4dd0e1",
  },
  resultLabel: {
    fontSize: 14,
    color: "#007ea7",
    textAlign: "center",
    marginBottom: 5,
    fontStyle: "italic",
  },
  resultado: {
    fontSize: 20,
    color: "#004d61",
    textAlign: "center",
    fontWeight: "bold",
  },
  buttonSection: {
    gap: 15,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  button: {
    flex: 1,
    backgroundColor: "#4dd0e1",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#00acc1",
  },
  addButton: {
    backgroundColor: "#aedff7", 
  },
  subtractButton: {
    backgroundColor: "#90caf9", 
  },
  multiplyButton: {
    backgroundColor: "#81d4fa", 
  },
  divideButton: {
    backgroundColor: "#80deea", 
  },
  buttonText: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },
  clearButton: {
    backgroundColor: "#00bcd4",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#0097a7",
    marginTop: 10,
  },
  clearText: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
