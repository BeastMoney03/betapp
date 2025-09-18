import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Octicons from '@expo/vector-icons/Octicons';
import { router, Tabs } from 'expo-router';
import { View } from 'react-native';

export default function TabLayout() {
  return ( 
    <Tabs screenOptions={{
    tabBarActiveTintColor: '#eee',
    tabBarInactiveTintColor: '#7a7a7aff',
    tabBarStyle: {
      position: 'absolute',
      backgroundColor: '#241e34',
      justifyContent: 'space-between',
      bottom: 15,
      marginHorizontal: 20,
      borderRadius: 30,
      height: 55,
    },

    tabBarIconStyle: {
      marginTop: 8,
    },
    
      headerStyle: {
      backgroundColor: '#151E3D',
      borderBottomWidth: 2,
      borderBottomColor: '#eee',
      },

      headerTintColor: '#B2D3C2',
      headerRight: (props) => {return <View
      style={{flexDirection: 'row', alignItems: 'center'}}>
        <AntDesign name="bell" size={24} color="#B2D3C2" style={{marginRight: 15}}/>
        <AntDesign name="logout" size={24} color="#B2D3C2" style={{marginRight: 15}} onPress={() => router.dismissAll()}/>
      </View> },
      headerShown: false
  }}>
      <Tabs.Screen
        name="home"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="user" color={color} />,
        }}
      />
    </Tabs>
  );
}