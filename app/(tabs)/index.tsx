import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';
import CartItem from './CartItem';

type Product = {
  id: string;
  name: string;
  price: number;
};

export default function App() {
  const [productName, setProductName] = useState<string>('');
  const [productPrice, setProductPrice] = useState<string>('');
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const addItem = () => {
    const trimmedName = productName.trim();
    const parsedPrice = parseFloat(productPrice);

    if (trimmedName === '' || productPrice.trim() === '') {
      Alert.alert('Fout', 'Vul een productnaam en prijs in.');
      return;
    }

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      Alert.alert('Fout', 'Voer een geldige prijs in groter dan 0.');
      return;
    }

    const newItem: Product = {
      id: Date.now().toString(),
      name: trimmedName,
      price: parsedPrice,
    };

    setCartItems((prevItems) => [...prevItems, newItem]);
    setProductName('');
    setProductPrice('');
    Keyboard.dismiss();
  };

  const removeItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  const content = (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Cart App</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Productnaam</Text>
        <TextInput
          style={styles.input}
          placeholder="Bijv. Laptop"
          placeholderTextColor="#000000"
          value={productName}
          onChangeText={setProductName}
        />

        <Text style={styles.label}>Prijs</Text>
        <TextInput
          style={styles.input}
          placeholder="Bijv. 999.99"
          placeholderTextColor="#000000"
          keyboardType="numeric"
          value={productPrice}
          onChangeText={setProductPrice}
        />

        <TouchableOpacity style={styles.addButton} onPress={addItem}>
          <Text style={styles.addButtonText}>Toevoegen aan winkelwagen</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Totale prijs</Text>
        <Text style={styles.totalPrice}>€ {totalPrice.toFixed(2)}</Text>
      </View>

      {cartItems.length === 0 ? (
        <Text style={styles.emptyText}>Je winkelwagen is nog leeg.</Text>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CartItem
              name={item.name}
              price={item.price}
              onRemove={() => removeItem(item.id)}
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );

  if (Platform.OS === 'web') {
    return content;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {content}
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'left',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#64748b',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    color: '#000000',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
    alignItems: 'center',
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 8,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1d4ed8',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#64748b',
    marginTop: 20,
  },
});