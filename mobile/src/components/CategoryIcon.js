import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCategoryMeta } from '../categories';
import { radius } from '../theme';

export default function CategoryIcon({ category, size = 40 }) {
  const meta = getCategoryMeta(category);
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: radius.sm, backgroundColor: meta.color + '28' }]}>
      <Ionicons name={meta.icon} size={size * 0.5} color={meta.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
});
