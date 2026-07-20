import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { AppText } from '../ui';
import { colors, radius, spacing } from '../../theme';

/**
 * AccountItem — 帳戶列項(Ionicons + 文字 + chevron,含按壓回饋)
 * @param {string} iconName  Ionicons 名稱
 * @param {string} text
 * @param {function} onPress
 */
function AccountItem({ iconName, text, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={text}
      style={({ pressed }) => [styles.itemView, pressed && styles.pressed]}
    >
      <View style={styles.iconWrap}>
        <Icon name={iconName} size={22} color={colors.primary} />
      </View>
      <AppText variant="subtitle" style={styles.itemText}>
        {text}
      </AppText>
      <Icon name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemView: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingHorizontal: spacing.md,
    columnGap: spacing.md,
  },
  pressed: {
    backgroundColor: colors.surfaceAlt,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    flex: 1,
  },
});

export default AccountItem;
