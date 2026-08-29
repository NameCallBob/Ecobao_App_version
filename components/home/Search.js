import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from '@expo/vector-icons/Ionicons';
import { AppText } from '../ui';
import { colors, radius, spacing, fontSize } from '../../theme';

/**
 * Search — 搜尋剩食輸入框
 * 未帶 value / onChangeText 時自行管理內部狀態(非受控);
 * 帶入時為受控元件,由父層決定篩選結果。
 */
function Search({
  title = '搜尋惜食',
  placeholder = '搜尋店家或剩食商品…',
  value,
  onChangeText,
}) {
  const [innerValue, setInnerValue] = useState('');
  const controlled = typeof value === 'string';
  const text = controlled ? value : innerValue;
  const handleChange = (next) => {
    if (!controlled) setInnerValue(next);
    if (typeof onChangeText === 'function') onChangeText(next);
  };

  return (
    <View style={styles.container}>
      {title ? (
        <AppText variant="h2" style={styles.heading}>
          {title}
        </AppText>
      ) : null}
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={20} color={colors.textMuted} style={styles.icon} />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          value={text}
          onChangeText={handleChange}
          clearButtonMode="always"
          accessibilityLabel="搜尋惜食"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  heading: {
    marginBottom: spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    height: 48,
  },
  icon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.body,
    color: colors.text,
  },
});

export default Search;
