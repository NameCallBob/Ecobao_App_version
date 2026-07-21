import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import Badge from './Badge';
import { colors, spacing } from '../../theme';

/**
 * PriceTag — 剩食優惠價顯示
 * @param {number} price          優惠價(必填)
 * @param {number} originalPrice  原價(選;有則顯示刪除線 + 折數 badge)
 * @param {string} currency       預設 'NT$'
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} showDiscount  顯示折數 badge(預設 true,需有 originalPrice)
 *
 * 折數以「幾折」呈現(台式):例如 6 折 = 原價 40%。
 */
const SIZE = {
  sm: { price: 'bodyStrong', original: 'caption' },
  md: { price: 'title', original: 'label' },
  lg: { price: 'h2', original: 'body' },
};

function formatDiscount(price, original) {
  if (!original || original <= 0 || price >= original) return null;
  // 台式折數:price/original * 10,四捨五入到 1 位
  const tenths = Math.round((price / original) * 100) / 10;
  const label = Number.isInteger(tenths) ? `${tenths}` : `${tenths}`;
  return `${label} 折`;
}

function PriceTag({
  price,
  originalPrice,
  currency = 'NT$',
  size = 'md',
  showDiscount = true,
  align = 'left',
  style,
}) {
  const s = SIZE[size] || SIZE.md;
  const hasOriginal = typeof originalPrice === 'number' && originalPrice > price;
  const discount = showDiscount && hasOriginal ? formatDiscount(price, originalPrice) : null;

  return (
    <View style={[styles.row, align === 'center' && styles.center, style]}>
      <AppText variant={s.price} color="accent">
        {currency}
        {price}
      </AppText>
      {hasOriginal ? (
        <AppText variant={s.original} color="muted" style={styles.original}>
          {currency}
          {originalPrice}
        </AppText>
      ) : null}
      {discount ? <Badge tone="accent" appearance="soft" label={discount} style={styles.badge} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
    flexWrap: 'wrap',
  },
  center: {
    justifyContent: 'center',
  },
  original: {
    textDecorationLine: 'line-through',
  },
  badge: {
    marginLeft: spacing.xs,
  },
});

export default PriceTag;
