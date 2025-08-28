import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {

    const router = useRouter();
    const [accepted, setAccepted] = useState(false);

    return (

         <LinearGradient
                colors={['#16132eff', '#020205ff']}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                >

        <View style={styles.container}>

             <Image
                        source={require('../../assets/images/logo.png')}
                        style={styles.logo}
                    />

            <TouchableOpacity style={styles.arrowContainer} onPress={() => router.dismissAll()}>
                <AntDesign name="arrowleft" size={28} color="white" />
            </TouchableOpacity>
                
                <View style={styles.inputContainer}>
                    <Feather name="user" size={15} color="#ccc" />
                    <TextInput
                        style={styles.textInput}
                        placeholder=" User"
                        placeholderTextColor="#ccc"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Feather name="mail" size={15} color="#ccc" />
                    <TextInput
                        style={styles.textInput}
                        placeholder=" Email"
                        placeholderTextColor="#ccc"
                        keyboardType="email-address"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Feather name="lock" size={15} color="#ccc" />
                    <TextInput
                        style={styles.textInput}
                        placeholder=" Password"
                        placeholderTextColor="#ccc"
                        secureTextEntry
                    />
                </View>

                <TouchableOpacity
                    style={styles.termsRow}
                    onPress={() => setAccepted(!accepted)}
                    activeOpacity={0.8}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: accepted }}
                    >
                    <View style={[styles.checkboxBox, accepted && styles.checkboxBoxChecked]}>
                        {accepted && <Feather name="check" size={14} color="#0f0" />}
                    </View>
                    <Text style={styles.termsLabel}>ACCEPT TERMS AND CONDITIONS</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttonLogin}>
                            <Text style={styles.textB}>Sign Up</Text>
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

    termsText: {
        color: '#ccc',
        fontSize: 10,
        width: '60%',
        textAlign: 'center',
        marginTop: 20,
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

    arrowContainer: {
        position: 'absolute',
        top: 40,
        left: 20,
        zIndex: 10,
        padding: 8,
    },

    termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '60%',
    marginTop: 18,
    gap: 10,
  },
  checkboxBox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#6c6a86',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: '#1d1c33',
    borderColor: '#8e89ff',
  },
  termsLabel: {
    color: '#ccc',
    fontSize: 12,
    flexShrink: 1,
  },
})