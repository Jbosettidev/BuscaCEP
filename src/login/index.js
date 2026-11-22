import {View, Text, StyleSheet, Button } from "react-native"
import {useNavigation} from '@react-navigation/native'
const Login = ({navigation}) => {
    return(
        <View style={styles.container}>
            <Text>
                Tela de Login
            </Text>
            <Button
            title = Ir para Home
            onPress = {() => navigation.navigate('Home')}
            
            
            />
            </View>
    )
}

export default function Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

