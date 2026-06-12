import { View, Text, Button } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function QuoteScreen() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');

  const fetchQuote = async () => {
    try {
      const response = await fetch(
        'https://dummyjson.com/quotes/random'
      );

      const result = await response.json();

      setQuote(result.quote);
      setAuthor(result.author);

      await AsyncStorage.setItem(
        'lastQuote',
        JSON.stringify(result)
      );

      console.log('Quote berhasil disimpan');
    } catch (error) {
      console.log(error);
    }
  };

  const loadQuote = async () => {
    try {
      const data = await AsyncStorage.getItem('lastQuote');

      if (data) {
        const result = JSON.parse(data);

        setQuote(result.quote);
        setAuthor(result.author);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          textAlign: 'center',
          marginBottom: 10,
        }}
      >
        {quote || 'Belum ada quote'}
      </Text>

      <Text
        style={{
          textAlign: 'center',
          marginBottom: 30,
          fontStyle: 'italic',
        }}
      >
        {author}
      </Text>

      <Button
        title="Fetch Quote"
        onPress={fetchQuote}
      />

      <View style={{ height: 15 }} />

      <Button
        title="Load Last Quote"
        onPress={loadQuote}
      />
    </View>
  );
}