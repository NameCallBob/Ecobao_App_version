import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenContainer, SectionHeading, EmptyState, CartRow } from '../components/ui';
import { orders as seedOrders } from '../data/seed';
import { ROUTES } from '../navigation/routes';
import { spacing } from '../theme';
import { sortOrders } from '../lib/orders';

/**
 * OrderPages — 我的訂單:清單或空狀態
 */
function OrderPages() {
  const navigation = useNavigation();
  const [data, setData] = useState(null);

  useEffect(() => {
    // 可取餐 → 準備中 → 已完成,讓需要行動的訂單排在最前
    setData(sortOrders(seedOrders));
  }, []);

  const renderItem = ({ item }) => <CartRow item={item} />;

  return (
    <ScreenContainer edges={['bottom']} padding="lg">
      <SectionHeading title="我的訂單" icon="receipt-outline" variant="h1" />
      {data && data.length > 0 ? (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />
      ) : (
        <EmptyState
          image={require('../images/noncart.jpg')}
          imageAccessibilityLabel="尚無訂單"
          title="還沒有訂單"
          message="開始選購惜食後,您的訂單就會顯示在這裡。"
          actionLabel="開始選購"
          onAction={() => navigation.navigate(ROUTES.BROWSE)}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing['2xl'],
  },
});

export default OrderPages;
