import {View, Text, StyleSheet, TextInput, Button} from 'react-native'

const Home = ({navigation}) = {
    const [cep, setCep] = useState('');
    //requisição da api com o async/await

    async function handleApi() {
        //consulta
        try{
            const response = await fetch(
                //endpoint da api
                `https://viacep.com.br/ws/${cep}json/`

            );
            const json = await response.json(viacep);

            //verifica se o CEP existe
        }
    }
}