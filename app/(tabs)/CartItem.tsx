import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type CartItemProps = {
  name: string;
  price: number;
  onRemove: () => void;
};

export default function CartItem({ name, price, onRemove }: CartItemProps) {
  return (
    <View style={styles.itemContainer}>
      <View>
        <Text style={styles.itemName}>{name}</Text>
        <Text style={styles.itemPrice}>€ {price.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
        <Text style={styles.removeButtonText}>Verwijderen</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  itemPrice: {
    fontSize: 15,
    color: '#475569',
    marginTop: 4,
  },
  removeButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  removeButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});