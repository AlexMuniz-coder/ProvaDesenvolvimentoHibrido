import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const { favoritos, alternarFavorito } = useFavoritos();

  useEffect(() => {
    setCarregando(true);
    setErro(null);
    listarProdutos()
      .then(setProdutos)
      .catch(() => setErro('Não foi possível carregar os produtos.'))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <ActivityIndicator style={styles.centro} />;
  if (erro) return <Text style={styles.centro}>{erro}</Text>;

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('Detalhe', { produtoId: item.id })}
        >
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>
          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>{favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}</Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, textAlign: 'center', marginTop: 32, padding: 16 },
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 16, fontWeight: 'bold' },
});