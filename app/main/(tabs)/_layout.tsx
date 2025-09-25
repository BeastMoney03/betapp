import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router, Tabs } from 'expo-router';
import Entypo from '@expo/vector-icons/Entypo';

export default function TabLayout() {
  return ( 
    <Tabs screenOptions={{
    tabBarActiveTintColor: '#cfcfcfff',
    tabBarInactiveTintColor: '#6d6f7ab2',
    tabBarStyle: {
      position: 'absolute',
      backgroundColor: '#1a1d33ff',
      justifyContent: 'space-between',
      bottom: 15,
      marginHorizontal: 20,
      borderRadius: 30,
      height: 55,
      borderTopWidth: 0,
    },

    tabBarIconStyle: {
      marginTop: 8,
    },
  
    headerShown: false
  }}>
      <Tabs.Screen
        name="home"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <Entypo size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '',
          tabBarIcon: ({ color }) => <FontAwesome5 size={26} name="user-alt" color={color} />,
        }}
      />
    </Tabs>
  );
}