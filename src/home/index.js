
import { useState } from 'react'
import { View, Text, StyleSheet, TextInput, Button } from 'react-native'

const Home = ({ navigation }) => {
    const [cep, setCep] = useState('');

    // Requisição da API com async/await
    async function handleApi() {

        // Consulta
        try {
            const response = await fetch(
                `https://viacep.com.br/ws/${cep}/json/`
            );

            const json = await response.json();

            if (!json.erro) {
                navigation.navigate('Detalhes', {
                    estado: json.uf,
                    cidade: json.localidade,
                    bairro: json.bairro,
                    endereco: json.logradouro
                });
            } else {
                // Quando o CEP não existe
                alert('CEP inexistente');
            }

        } catch (error) {
            // Erro de conexão com a internet/API
            alert('Erro ao buscar o CEP na API');
        }
    }

    return (
        <View style={styles.container}>

            <Text style={{ fontSize: 25 }}>API CEP</Text>

            <TextInput
                style={{ fontSize: 25 }}
                placeholder='Digite seu CEP'
                keyboardType='numeric'
                maxLength={8}
                onChangeText={(t) => setCep(t.replace(/\D/g, ''))}
            />

            <Button title='Pesquisar' onPress={handleApi} />

        </View>
    )
}

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
})
