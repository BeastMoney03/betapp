import { AuthContext } from '@/contexts/AuthContext';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App(){

  // States for email and password inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Inline form error (red helper text)
  const [formError, setFormError] = useState('');

  // Context for authentication
  const { login, isLoading } = useContext(AuthContext);
  const router = useRouter();
  
  // Function to handle login
  const handleLogin = async () => {
    // show inline error instead of Alert if fields are empty
    if (!email || !password) {
      setFormError('Please fill in email and password.');
      return;
    }
    try {
      setFormError('');
      await login(email, password);
      router.navigate('/main/home');
    } catch (err: any) {
      // Keep alert for real auth errors from backend
      const msg = err?.message ?? 'Could not log in. Please try again.';
      setFormError(msg); // optionally also show inline
    }
  };

  // Clear inline error as user types
  const onChangeEmail = (val: string) => {
    setEmail(val);
    if (formError && val && password) setFormError('');
  };
  const onChangePassword = (val: string) => {
    setPassword(val);
    if (formError && email && val) setFormError('');
  };

  return (

    // Background gradient
    <LinearGradient
      colors={['#242841ff', '#08080fff']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >

      <View style = {styles.container}>

        {/* App Logo */}
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Feather name="mail" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder="  Email"
            placeholderTextColor="#ccc"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={onChangeEmail}
            returnKeyType="next"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Feather name="lock" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder="  Password"
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={onChangePassword}
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />
        </View>

        {/* Inline error helper (red text) */}
        {!!formError && (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {formError}
          </Text>
        )}

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.buttonLogin, isLoading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          <LinearGradient
            colors={['#181629a2', '#2a2e4788']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          {isLoading ? (
            <ActivityIndicator color="#ccc" />
          ) : (
            <Text style={styles.textB}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Forgot Password Link */}
        <View style={{ width: '60%', alignItems: 'flex-end' }}>
          <TouchableOpacity onPress={() => router.navigate('/reset')}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.orText}>or</Text>

        {/* Social Media Login Options */}
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialCircle}>
            <FontAwesome name="facebook" size={24} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialCircle}>
            <FontAwesome name="instagram" size={24} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialCircle}>
            <FontAwesome name="twitter" size={24} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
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
    paddingTop: 120,
  },

  textInput:{ 
    flex: 1, 
    color: 'white', 
    backgroundColor: 'transparent', 
    borderWidth: 0, 
    textAlign: 'left', 
    fontSize: 16,
  },

  logo:{ 
    width: 200, 
    height: 200, 
    borderRadius: 20 
  },

  inputContainer:{ 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#282c4b46', 
    borderRadius: 50, 
    height: 45, 
    width: '75%', 
    marginTop: 10, 
    paddingHorizontal: 10,
    borderWidth: 0.6,
    borderColor: '#ccc',
  },

  errorText: {
    width: '75%',
    color: '#ff6b6b',
    marginTop: 6,
    fontSize: 12,
    marginLeft: 20,
  },

  forgotText:{ 
    color: '#ccc', 
    marginTop: 8, 
    marginBottom: 8, 
    fontSize: 12,
    textDecorationLine: 'underline'
  },

  buttonLogin:{ 
    marginTop: 20, 
    width: '60%', 
    borderRadius: 30,
    overflow: 'hidden', 
    height: 45, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: 'rgba(44, 42, 77, 0.8)',
    borderWidth: 0.6,
    borderColor: '#ccc',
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
    backgroundColor: '#282c4b6b', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginHorizontal: 4,
    borderWidth: 0.6,
    borderColor: '#ccc',
  },

  signUpText:{ 
    color: '#ccc', 
    marginTop: 16, 
    fontSize: 12,
    top: 5,
    textDecorationLine: 'underline'
  }
});
