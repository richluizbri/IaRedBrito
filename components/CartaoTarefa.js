import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';

export default function CartaoTarefa({titulo, categoria, prazo, concluida}) {
    return (
        <View style={styles.card}>
            <Text>Titulo: {titulo}</Text>
            <Text>Categoria: {categoria}</Text>
            <Text>Prazo: {prazo}</Text>
            <Text
            style = {concluida ? styles.concluido : styles.pendente}
            >{concluida ? "Disponível" : "Em separação"}</Text>
            <TouchableOpacity 
            onPress={() => Alert.alert(`Detalhes da Peça\nTitulo: ${titulo}\nPrazo: ${prazo}}`)}
            >
                <Text>Ver Detalhes</Text>
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        backgroundColor: '#fff8f0',
        borderRadius: 10,
        padding: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#c8860a',
    },
    concluido: {
        color: 'green',
        fontWeight: 'bold'
    },
    pendente: {
        color: '#c8860a',
        fontWeight: 'bold'
    }
})
