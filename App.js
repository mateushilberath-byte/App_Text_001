import React from 'react';
import {View, Text} from 'react-native';

function App() {
  return(
  <View style={{flex: 1, padding:40, backgroundColor: 'green'}}>
    <Text style= {{backgroundColor: 'grey', color: 'red', fontSize: 40, textAlign: 'center', marginBottom: 45, fontFamily: 'Brush Script MT'}}>
      POEMA
    </Text>
    <Text style = {{fontSize: 28}}>
      <Text>Ó mar salgado... {'\n'}quanto do teu sal </Text>
      <Text style= {{fontFamily: 'Bernard MT Condensed'}}>são lágrimas de Portugal!{'\n'}</Text>
      <Text style= {{fontSize:33, fontWeight: 'bold'}}>Quantos filhos em vão rezaram!{'\n'}</Text>
      <Text style= {{fontSize: 20, fontStyle: 'italic'}}>Quantas noivas ficaram por casar?{'\n'}</Text>
      <Text>Pra que fosses nosso, ó mar!{'\n'}</Text>
      <Text style= {{fontSize: 15}}>...{'\n'}</Text>
      <Text style= {{fontFamily:'VT323'}}>Valeu a pena? {'\n'}Tudo vale a pena{'\n'}</Text>
<Text>Se a alma não é pequena!</Text>
    </Text>
    <Text style= {{backgroundColor: 'red', color: 'black', fontSize: 40, textAlign: 'center', marginTop: 55, fontFamily: 'Brush Script MT'}}>
    Fernando Pessoa {'\n'} (1888-1935)
    </Text>
  </View>
  );
}
export default App;