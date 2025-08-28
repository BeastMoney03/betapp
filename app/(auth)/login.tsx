import { AuthContext } from '@/contexts/AuthContext';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function App(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const context = useContext(AuthContext);
    const router = useRouter();
    
    const handleLogin = async () => {
    console.log("Login:", { email, password });
    const success = await context.login(email, password);

    if (success) {
        router.navigate('/main/home');
    }
    };

    const handleRegister = () => {
        console.log("Registro");
    };

    const handleForgotPassword = () => {
        console.log("Olvidé mi contraseña");
    };

    return (

            <LinearGradient
        colors={['#1a1c3bff', '#020205ff']}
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
                <Image
                    source={require('../../assets/images/mail.png')}
                    style={styles.inputIcon}
                />
                <TextInput
                    style={styles.textInput}
                    placeholder="Email"
                    placeholderTextColor="#ccc"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

        <View style={styles.inputContainer}>
                <Image
                    source={require('../../assets/images/lock.png')}
                    style={styles.inputIcon}
                />
                <TextInput
                    style={styles.textInput}
                    placeholder="Password"
                    placeholderTextColor="#ccc"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

        <TouchableOpacity style={styles.buttonLogin} onPress={handleLogin}>
            <Text style={styles.textB}>Login</Text>
        </TouchableOpacity>

        <View style={{ width: '60%', alignItems: 'flex-end' }}>
            <TouchableOpacity onPress={() => router.navigate('/reset')}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
        </View>

         <Text style={styles.orText}>or</Text>

         <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialCircle}>
                <FontAwesome name="facebook" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialCircle}>
                <FontAwesome name="instagram" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialCircle}>
                <MaterialCommunityIcons name="gmail" size={24} color="#fff" />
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
    gradient: {
    flex: 1,
  },

     container :{
        flex: 1,
        alignItems: "center",
        paddingTop: 160,
    },

    textInput: {
        flex: 1,
        color: 'white',
        backgroundColor: 'transparent',
        borderWidth: 0,
        textAlign: 'left',
        fontSize: 16,
    },

    logo: {
        width: 200,
        height: 200,
        borderRadius: 20
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1d1c338e',
        borderRadius: 20,
        height: 40,
        width: '75%',
        marginTop: 10,
        paddingHorizontal: 10,
    },

    inputIcon: {
        width: 24,
        height: 24,
        marginRight: 8,
        tintColor: '#fff'
    },

    forgotText: {
        color: '#B2D3C2',
        marginTop: 8,
        marginBottom: 8,
        fontSize: 12,
        textDecorationLine: 'underline',
    },

    buttonLogin: {
        marginTop: 20,
        width: '60%',
        borderRadius: 30,
        overflow: 'hidden',
        height: 45,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#191533ff',
    },
    
    buttonGradient: {
        paddingVertical: 12,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },

    textB: {
        color: 'white',
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold'
    },

    orText: {
        color: '#B2D3C2',
        marginVertical: 8,
        fontSize: 14,
        textAlign: 'center',
        width: '60%',
        alignSelf: 'center',
    },

    socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    width: '60%',
    alignSelf: 'center',
    gap: 16,
    },
    
    socialCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#1d1c33ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 4,
    },

    signUpText: {
        color: '#B2D3C2',
        marginTop: 16,
        fontSize: 12,
        textDecorationLine: 'underline'
    }
})