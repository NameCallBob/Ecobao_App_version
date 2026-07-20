import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import AppText from './AppText';
import Badge from './Badge';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * CartRow — 購物車 / 訂單共用列(取代 CartPage 與 OrderPages 的重複列)
 * @param {object} item   { image, store, name, price, quantity, status? }
 * @param {node} right    右側附件(選,例如刪除鈕)
 */
function CartRow({ item, right }) {
  return (
    <View style={styles.container}>
      <Image
        source={item.image}
        style={styles.image}
        resizeMode="cover"
        accessible
        accessibilityLabel={`${item.name} 圖片`}
      />
      <View style={styles.textView}>
        <View style={styles.storeRow}>
          <AppText variant="bodyStrong" numberOfLines={1} style={styles.store}>
            {item.store}
          </AppText>
          {item.status ? <Badge tone="primary" label={item.status} /> : null}
        </View>
        <AppText variant="body" color="muted" numberOfLines={1} style={styles.name}>
          {item.name}
        </AppText>
        <View style={styles.metaRow}>
          <AppText variant="bodyStrong" color="accent">
            NT${item.price}
          </AppText>
          <AppText variant="label" color="muted">
            數量 {item.quantity}
          </AppText>
        </View>
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    borderRadius: radius.lg,
    marginVertical: spacing.sm,
    padding: spacing.md,
    columnGap: spacing.md,
    ...shadow.soft,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: radius.md,
  },
  textView: {
    flex: 1,
    rowGap: 2,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: spacing.sm,
  },
  store: {
    flexShrink: 1,
  },
  name: {
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
});

export default CartRow;
