import React, { useEffect, useState } from 'react';
import { View, FlatList, Pressable, Alert, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Swipeable } from 'react-native-gesture-handler';
import Icon from '@expo/vector-icons/Ionicons';
import { ScreenContainer, SectionHeading, EmptyState, CartRow, AppButton, AppText } from '../../components/ui';
import { cartItems as seedCart } from '../../data/seed';
import { ROUTES } from '../../navigation/routes';
import { colors, radius, spacing, shadow } from '../../theme';
import { cartSummary, removeItem } from '../../lib/cart';
import { formatCurrency } from '../../lib/pricing';

/**
 * CartPage — 購物車:左滑刪除 + 固定結帳鈕
 */
function CartPage() {
  const navigation = useNavigation();
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(seedCart);
  }, []);

  const deleteItem = (id) => {
    setData((prev) => removeItem(prev, id));
  };

  const { subtotal, savings, count } = cartSummary(data);

  const checkout = () => {
    if (!data || data.length === 0) return;
    Alert.alert('確認結帳', '確定要送出這筆惜食訂單嗎?', [
      { text: '取消', style: 'cancel' },
      {
        text: '確定',
        onPress: () => setData([]),
      },
    ]);
  };

  const renderItem = ({ item }) => {
    const rightActions = () => (
      <Pressable
        style={styles.deleteContainer}
        onPress={() => deleteItem(item.id)}
        accessibilityRole="button"
        accessibilityLabel={`刪除 ${item.name}`}
      >
        <Icon name="trash-outline" size={22} color={colors.textInverse} />
        <AppText variant="caption" color="inverse" weight="600" style={styles.deleteText}>
          刪除
        </AppText>
      </Pressable>
    );
    return (
      <Swipeable renderRightActions={rightActions}>
        <CartRow item={item} />
      </Swipeable>
    );
  };

  const hasItems = data && data.length > 0;

  return (
    <ScreenContainer edges={['top']} padding="lg">
      <SectionHeading title="購物車" icon="cart-outline" variant="h1" />
      {hasItems ? (
        <>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
          />
          <View style={styles.checkoutBar}>
            <View style={styles.totalRow}>
              <AppText variant="label" color="muted">
                合計 · {count} 件
              </AppText>
              <AppText variant="h3" color="accent">
                {formatCurrency(subtotal)}
              </AppText>
              {savings > 0 ? (
                <AppText variant="caption" color="muted">
                  已省 {formatCurrency(savings)}
                </AppText>
              ) : null}
            </View>
            <AppButton
              variant="secondary"
              size="lg"
              title="結帳"
              icon="checkmark-circle-outline"
              onPress={checkout}
              style={styles.checkoutBtn}
            />
          </View>
        </>
      ) : (
        <EmptyState
          image={require('../../images/noncart.jpg')}
          imageAccessibilityLabel="購物車是空的"
          title="購物車是空的"
          message="加入店家的惜食商品後,您的購物車就會顯示在這裡。"
          actionLabel="開始選購"
          onAction={() => navigation.navigate(ROUTES.BROWSE)}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing.md,
  },
  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
    ...shadow.card,
  },
  totalRow: {
    rowGap: 2,
  },
  checkoutBtn: {
    flex: 1,
  },
  deleteContainer: {
    backgroundColor: colors.danger,
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    width: 84,
    marginVertical: spacing.sm,
    marginLeft: spacing.sm,
  },
  deleteText: {
    marginTop: 2,
  },
});

export default CartPage;
