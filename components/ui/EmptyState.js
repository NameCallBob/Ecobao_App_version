import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import AppText from './AppText';
import AppButton from './AppButton';
import { spacing } from '../../theme';

/**
 * EmptyState — 空狀態(取代 CartPage / OrderPages 重複的 NonGoodsPage)
 * @param {any} image        require(...) 圖(選)
 * @param {string} icon      未提供 image 時的 Ionicons 名稱(選,交由呼叫端以自訂 icon 元素 imageNode)
 * @param {string} title
 * @param {string} message
 * @param {string} actionLabel
 * @param {function} onAction
 */
function EmptyState({ image, imageAccessibilityLabel, title, message, actionLabel, onAction, style }) {
  return (
    <View style={[styles.container, style]}>
      {image ? (
        <Image
          source={image}
          style={styles.image}
          resizeMode="contain"
          accessible
          accessibilityLabel={imageAccessibilityLabel || title}
        />
      ) : null}
      {title ? (
        <AppText variant="h2" align="center" style={styles.title}>
          {title}
        </AppText>
      ) : null}
      {message ? (
        <AppText variant="body" color="muted" align="center" style={styles.message}>
          {message}
        </AppText>
      ) : null}
      {actionLabel ? (
        <AppButton title={actionLabel} icon="storefront-outline" onPress={onAction} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  image: {
    width: 220,
    height: 220,
  },
  title: {
    marginTop: spacing.lg,
  },
  message: {
    marginTop: spacing.sm,
  },
  action: {
    marginTop: spacing.xl,
    minWidth: 180,
  },
});

export default EmptyState;
