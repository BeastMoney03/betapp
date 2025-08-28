import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Tab() {
    const user = {
    name: "Martin Lopez",
    email: "martin@email.com",
    balance: "$1,250.00"};
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <AntDesign name="user" size={90} color="#2d4691" />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user.name}</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user.email}</Text>
      </View>

      <View style={[styles.infoBox, styles.balanceBox]}>
        <Text style={styles.label}>Balance</Text>
        <Text style={styles.balance}>{user.balance}</Text>
      </View>

      <TouchableOpacity style={styles.buttonEdit}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    paddingTop: 60,
  },
  iconWrapper: {
    backgroundColor: '#B2D3C2',
    borderRadius: 60,
    padding: 18,
    marginBottom: 30,
    elevation: 4,
    shadowColor: '#2d4691',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  infoBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#2d4691',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
  },
  label: {
    color: '#7a7a7a',
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '600',
  },
  value: {
    color: '#2d4691',
    fontSize: 18,
    fontWeight: 'bold',
  },
  balanceBox: {
    backgroundColor: '#B2D3C2',
    borderWidth: 2,
    borderColor: '#2d4691',
  },
  balance: {
    color: '#151E3D',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 2,
  },
  buttonEdit: {
    marginTop: 30,
    backgroundColor: '#2d4691',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 40,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
})
