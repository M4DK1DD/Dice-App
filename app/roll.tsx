import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity,} from 'react-native';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function App() {
  const [diceValue, setDiceValue] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const navigation = useNavigation();

  let [fontsLoaded] = useFonts({
    'RetroArcade': PressStart2P_400Regular,
  });

  const rollDice = () => {
    setIsRolling(true);

    setTimeout(() => {
      const newValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(newValue);
      setIsRolling(false);
    }, 600);
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>{"< RETURN"}</Text>
      </TouchableOpacity>

        <View style={styles.container}>
            <View style={styles.header}>
        </View>

        <View style={styles.gameArea}>
            <View style={styles.diceContainer}>
                < Text style={styles.diceDisplay}>
                {isRolling ? "?" : diceFaces[diceValue - 1]}
                </Text>
            </View>
        
        <Text style={styles.statusText}>
          {isRolling ? "ROLLING..." : "READY TO ROLL"}
        </Text>
        
        <TouchableOpacity 
          style={styles.button} 
          onPress={rollDice}
          disabled={isRolling}
        >
          <Text style={styles.buttonText}>ROLL DICE</Text>
        </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    marginTop: 40,
    alignItems: 'center',
  },
  title: {
    fontFamily: 'RetroArcade',
    fontSize: 22,
    color: '#00FFFF',
    textShadowColor: '#008B8B',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 1,
  },
  gameArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  diceContainer: {
    width: 180,
    height: 180,
    backgroundColor: '#111',
    borderWidth: 6,
    borderColor: '#FF00FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#FF00FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },

  diceDisplay: {
    fontFamily: 'RetroArcade',
    fontSize: 100,
    color: '#00FF00',
  },

  diceText: {
    fontFamily: 'RetroArcade',
    fontSize: 72,
    color: '#FFF',
  },
  statusText: {
    fontFamily: 'RetroArcade',
    fontSize: 12,
    color: '#FFFF00',
    marginBottom: 40,
    marginTop: 40,
  },
  button: {
    backgroundColor: '#00FF00',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderBottomWidth: 6,
    borderBottomColor: '#008000',
  },
  buttonText: {
    fontFamily: "RetroArcade",
    fontSize: 16,
    color: '#000',
  },
  backButton: {
    position: 'absolute',
    top: 50, 
    left: 15, 
    backgroundColor: '#222', 
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 2, 
    borderColor: '#00FFFF',
    zIndex: 10,
  },
  backButtonText: {
    fontFamily: 'RetroArcade',
    fontSize: 10,
    color: '#00FFFF',
    textTransform: 'uppercase'
  },
})