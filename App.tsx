import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState<string>("")
  const [lowerRate, setLowerRate] = useState<number>(0)
  const [upperRate, setUpperRate] = useState<number>(0)

  const calculate = () => {
    const ageAsNumber = Number(age)

    if (isNaN(ageAsNumber)) {
      setLowerRate(0)
      setUpperRate(0)
      return
    }

    const maxHr = 220 - ageAsNumber
    setLowerRate(maxHr * 0.65)
    setUpperRate(maxHr * 0.85)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Ideal Heart Rate Limits Calculator</Text>

      <TextInput
        placeholder="Enter your age"
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
        style={{
          color: 'white',
          borderColor: 'white',
          borderWidth: 1,
          borderRadius: 8,
          padding: 8,
          width: '80%'
        }}
      />

      <Text style={styles.result}>Lower limit: {lowerRate.toFixed(0)}</Text>
      <Text style={styles.result}>Upper limit: {upperRate.toFixed(0)}</Text>

      <Button title="Calculate" onPress={calculate} />
      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a004aff',
    alignItems: 'center',
    marginTop: 32,
    padding: 8,
    textDecorationColor: 'white'
   },

  heading: {
    fontSize: 24,
    marginBottom: 12,
    color: 'white'
  },

  result: {
    color: 'white',
    fontSize: 18,
    marginTop: 8
  },


})
