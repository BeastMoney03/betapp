import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Tab() {
     const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      <ScrollView contentContainerStyle={styles.matchesContainer}>
        {/* Ejemplo de partido */}
        <View style={styles.matchBox}>
          <View style={styles.teamsRow}>
            <FontAwesome name="soccer-ball-o" size={24} color="#2d4691" />
            <Text style={styles.teamText}>BARSA vs REAL</Text>
          </View>
          <Text style={styles.matchTime}>Today 18:00</Text>
          <View style={styles.betRow}>
            <TouchableOpacity style={styles.betButton}>
              <Text style={styles.betText}>Bet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.betButton}>
              <Text style={styles.betText}>Bet</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Puedes duplicar el bloque anterior para más partidos */}
        <View style={styles.matchBox}>
          <View style={styles.teamsRow}>
            <FontAwesome name="soccer-ball-o" size={24} color="#2d4691" />
            <Text style={styles.teamText}>LIVERPOOL vs BAYERN</Text>
          </View>
          <Text style={styles.matchTime}>Tomorrow 20:30</Text>
          <View style={styles.betRow}>
            <TouchableOpacity style={styles.betButton}>
              <Text style={styles.betText}>Bet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.betButton}>
              <Text style={styles.betText}>Bet</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity style={styles.myBetsButton}>
        <AntDesign name="profile" size={20} color="#fff" />
        <Text style={styles.myBetsText}>My Bets</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d4691',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#7a7a7a',
    marginBottom: 18,
    textAlign: 'center',
  },
  matchesContainer: {
    alignItems: 'center',
    paddingBottom: 30,
  },
  matchBox: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    width: 320,
    elevation: 2,
    shadowColor: '#2d4691',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
  },
  teamsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  teamText: {
    fontSize: 18,
    color: '#2d4691',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  matchTime: {
    fontSize: 14,
    color: '#7a7a7a',
    marginBottom: 10,
  },
  betRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  betButton: {
    backgroundColor: '#B2D3C2',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 18,
    marginHorizontal: 4,
  },
  betText: {
    color: '#2d4691',
    fontWeight: 'bold',
    fontSize: 15,
  },
  myBetsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2d4691',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 30,
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    elevation: 2,
  },
  myBetsText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
