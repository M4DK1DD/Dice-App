import { PressStart2P_400Regular, useFonts } from "@expo-google-fonts/press-start-2p";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  let [fontsLoaded] = useFonts({
    'RetroArcade': PressStart2P_400Regular,
  });

  if (!fontsLoaded) return null;
  return (
    <View style={styles.container}
    >
      <Text style={{
        fontFamily: "RetroArcade",
        fontSize: 50,
        color: '#00FF00',
        textAlign: "center",
        marginBottom: 10,
        textShadowColor: '#000',
        textShadowOffset: { width: 4, height: 4 },
        textShadowRadius: 1,
      }}>
        Luck Roller
      </Text>
      <Text style={{
        fontFamily: "RetroArcade",
        fontSize: 20,
        color: '#00FF00',
        textAlign: "center",
        marginBottom: 40,
        textShadowColor: "#000",
        textShadowOffset: { width: 4, height: 4 },
        textShadowRadius: 1,
      }}>
        (Know your luck now!)
      </Text>
      <Link 
        style={styles.buttonContainer}
        href="/roll">Start</Link>
          <View style={styles.footerContainer}>
            <Text style={styles.footer}>
              © 2026 Jay Michael Santos
            </Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#999999',
    paddingVertical: 15,
    alignItems: 'center',
  },
  
  footer: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },

  buttonContainer: {
    backgroundColor: '#00FF00',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderBottomWidth: 6,
    borderBottomColor: '#008000',
    fontFamily: "RetroArcade",
    fontSize: 16,
    color: '#000',

  },

  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: "center",
    alignItems: "center",
  },

})