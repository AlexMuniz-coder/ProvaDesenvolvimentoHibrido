# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Alex Muniz de Almeida
- Matricula: 1250114839

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|App.js|A rota "Detalhe" importava e usava ProdutoScreen (./src/screens/ProdutoScreen), que não existe na pasta src/screens (a tela existente é DetalheScreen).|Alterei o import para ./src/screens/DetalheScreen e atualizei o component da tela "Detalhe" para DetalheScreen.|
|App.js|A rota "Detalhe" importava e usava ProdutoScreen (./src/screens/ProdutoScreen), que não existe na pasta src/screens (a tela existente é DetalheScreen).|Importei FavoritosProvider de ./src/context/FavoritosContext e envolvi o NavigationContainer com ele.|
|.gitignore|Não existia o arquivo .gitinore|Adicionado arquivo .gitignore para impedir o commit de modulo|
|ListaScreen.js e DetalheScreen.js|A ListaScreen enviava { id: item.id } na navegação enquanto a DetalheScreen desestruturava { produtoId } de route.params, deixando produtoId como undefined.   |Alterei a chamada em ListaScreen.js para navigation.navigate('Detalhe', { produtoId: item.id }) para padronizar o nome do parâmetro com DetalheScreen.js|
|firebase.js | Incluidas as configurações do firebase | ID provadesenvolvimentohibr-6a49d |
| `src/services/sessao.js` | Token de sessão era salvo com `AsyncStorage` (`localStorage` em texto puro e persistente no navegador), expondo a sessão a roubo/XSS. | Usei `window.sessionStorage` quando `Platform.OS === 'web'` e `expo-secure-store` nas plataformas nativas. |
| `src/screens/DetalheScreen.js` | `setInterval` dentro do `useEffect` não era limpo, acumulando requisições repetidas mesmo após sair da tela. | Salvei o retorno em `intervalId` e adicionei `return () => clearInterval(intervalId)` na limpeza do `useEffect`. |

App.js | A rota "Detalhe" importava e usava ProdutoScreen (./src/screens/ProdutoScreen), que não existe na pasta src/screens (a tela existente é DetalheScreen). | Alterei o import para ./src/screens/DetalheScreen e atualizei o component da tela "Detalhe" para DetalheScreen.

App.js | useFavoritos() retornava null na ListaScreen porque o FavoritosProvider não envolvia a árvore de navegação do aplicativo.| Importei FavoritosProvider de ./src/context/FavoritosContext e envolvi o NavigationContainer com ele.

.gitignore | Adicionado arquivo .gitignore para impedir o commit de modulos

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase:

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| | | | |

## Questão 5 

| `src/api.js` | `listarProdutos` não verificava `resposta.ok`, permitindo que respostas HTTP com erro (como `404` ou `500`) passassem sem lançar erro. | Adicionei `if (!resposta.ok) throw new Error('Falha ao buscar produtos');` antes de ler o JSON. |

| `src/screens/ListaScreen.js` | Não havia feedback de carregamento nem tratamento de erro no `useEffect`, deixando a tela sem aviso durante a busca ou em falhas. | Criei os estados `carregando` e `erro`, adicionei `.catch()` e `.finally()`, e renderizei `ActivityIndicator` ou mensagem de erro antes da `FlatList`. |