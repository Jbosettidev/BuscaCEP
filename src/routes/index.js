// import os navigation
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Login from '../login'
import Home from '../home'
import Detalhes from '../detalhes';
//! depois importar a tela detalhes

export default function Routes() {
    const Stack = createNativeStackNavigator();
    
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name= 'Login' component={Login} /> 
                <Stack.Screen name= 'Home' component={Home} />
                <Stack.Screen name= 'Detalhes' component={Detalhes} />

            </Stack.Navigator>
        </NavigationContainer>
    )
}