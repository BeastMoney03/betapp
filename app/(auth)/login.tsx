import { AuthContext } from '@/contexts/AuthContext';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App(){

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, isLoading } = useContext(AuthContext);
  const router = useRouter();
  
  const handleLogin = async () => {
    try {
      if (!email || !password) {
        Alert.alert("Please enter both email and password.");
        return;
      }
      await login(email, password);
      router.navigate('/main/home');
    } catch (err: any) {
      Alert.alert("Error", err?.message ?? "Could not log in. Please try again.");
    }
  };

  return (
    <LinearGradient
      colors={['#202047ff', '#080716ff']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style = {styles.container}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />

        <View style={styles.inputContainer}>
          <Feather name="mail" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder="  Email"
            placeholderTextColor="#ccc"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="lock" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder="  Password"
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity
          style={[styles.buttonLogin, isLoading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? <ActivityIndicator /> : <Text style={styles.textB}>Login</Text>}
        </TouchableOpacity>

        <View style={{ width: '60%', alignItems: 'flex-end' }}>
          <TouchableOpacity onPress={() => router.navigate('/reset')}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.orText}>or</Text>

        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialCircle}>
            <Feather name="facebook" size={24} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialCircle}>
            <FontAwesome name="instagram" size={24} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialCircle}>
            <Feather name="twitter" size={24} color="#ccc" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => router.navigate('/register')}>
          <Text style={styles.signUpText}>You don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}


const styles = StyleSheet.create({
  gradient:{ 
    flex: 1
  },

  container:{ 
    flex: 1, 
    alignItems: "center", 
    paddingTop: 160 
  },

  textInput:{ 
    flex: 1, 
    color: 'white', 
    backgroundColor: 'transparent', 
    borderWidth: 0, 
    textAlign: 'left', 
    fontSize: 16 
  },

  logo:{ 
    width: 200, 
    height: 200, 
    borderRadius: 
    20 
  },

  inputContainer:{ 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#232647c9', 
    borderRadius: 20, 
    height: 40, 
    width: '75%', 
    marginTop: 10, 
    paddingHorizontal: 10 
  },

  inputIcon:{ 
    width: 24, 
    height: 24, 
    marginRight: 8, 
    tintColor: '#fff' 
  },

  forgotText:{ 
    color: '#ccc', 
    marginTop: 8, 
    marginBottom: 8, 
    fontSize: 12
  },

  buttonLogin:{ 
    marginTop: 20, 
    width: '60%', 
    borderRadius: 30,
    overflow: 'hidden', 
    height: 45, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: 'rgba(37, 34, 80, 1)'
  },

  textB:{ 
    color: '#ccc', 
    textAlign: 'center', 
    fontSize: 20, 
    fontWeight: 'bold'
  },

  orText:{ 
    color: '#ccc', 
    marginVertical: 8,
    fontSize: 14, 
    textAlign: 'center', 
    width: '60%', 
    alignSelf: 'center' 
  },

  socialContainer:{ 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginVertical: 8, 
    width: '60%', 
    alignSelf: 'center', 
    gap: 16
  },

  socialCircle:{ 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: '#1d1c33ff', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginHorizontal: 4
  },

  signUpText:{ 
    color: '#ccc', 
    marginTop: 16, 
    fontSize: 12,
  }
});
