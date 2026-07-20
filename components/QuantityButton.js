import React, { useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { AppText, AppButton } from './ui';
import { colors, radius, spacing } from '../theme';

/**
 * QuantityButton — 數量 +/- 與加入購物車按鈕
 * @param {function} setModalVisible  加入後關閉 modal
 * @param {function} onAdd            回傳加入的數量(選)
 */
function QuantityButton({ setModalVisible, onAdd }) {
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : q));

  const addCart = () => {
    if (typeof onAdd === 'function') onAdd(quantity);
    if (typeof setModalVisible === 'function') setModalVisible(false);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.quantityContainer}>
        <Pressable
          onPress={decrease}
          disabled={quantity <= 1}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="減少數量"
          style={({ pressed }) => [styles.stepper, pressed && styles.pressed, quantity <= 1 && styles.stepperDisabled]}
        >
          <Icon name="remove" size={22} color={quantity <= 1 ? colors.disabledText : colors.primary} />
        </Pressable>
        <AppText variant="subtitle" style={styles.quantity}>
          {quantity}
        </AppText>
        <Pressable
          onPress={increase}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="增加數量"
          style={({ pressed }) => [styles.stepper, pressed && styles.pressed]}
        >
          <Icon name="add" size={22} color={colors.primary} />
        </Pressable>
      </View>
      <AppButton
        variant="secondary"
        size="lg"
        fullWidth
        title="加入購物車"
        icon="cart-outline"
        onPress={addCart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    rowGap: spacing.lg,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    padding: spacing.xs,
    columnGap: spacing.sm,
  },
  stepper: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperDisabled: {
    backgroundColor: colors.surfaceAlt,
  },
  pressed: {
    opacity: 0.75,
  },
  quantity: {
    minWidth: 32,
    textAlign: 'center',
  },
});

export default QuantityButton;
