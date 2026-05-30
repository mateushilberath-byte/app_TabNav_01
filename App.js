import React from "react";
import Home from "./src/ui/Home";
import List from "./src/ui/List";
import Contactus from "./src/ui/Contactus";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialIcons } from "@expo/vector-icons";

export default function App() {
  const tab = createBottomTabNavigator();
  return(
   <NavigationContainer>
    <tab.Navigator screenOptions={{tabBarActiveBackgroundColor: 'green', 
      tabBarActiveTintColor: 'black', tabBarLabelPosition: 'beside-icon', tabBarLabelStyle: {fontSize: 20}}}>
      <tab.Screen name="Home" component={Home}/>
      <tab.Screen name="List" component={List} options={{tabBarIcon:()=>(<MaterialIcons name='home' size={20} color={'blue'}/>)}}/>
      <tab.Screen name="Contact" component={Contactus}/>
    </tab.Navigator>
   </NavigationContainer>
  );
}