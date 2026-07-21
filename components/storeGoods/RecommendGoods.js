import React, { useState } from 'react';
import { View, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { AppText, PriceTag, SectionHeading } from '../ui';
import GoodInfo from './GoodInfo';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * RecommendGoods — 精選剩食商品(橫向捲動)
 * @param {Array} products  由 StorePage 傳入(來自 seed)
 */
function RecommendGoods({ products = [] }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectGood, setSelectGood] = useState(null);

  const openGood = (item) => {
    setSelectGood(item);
    setModalVisible(true);
  };

  return (
    <View>
      <SectionHeading title="精選惜食" icon="sparkles-outline" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {products.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => openGood(item)}
            accessibilityRole="button"
            accessibilityLabel={`${item.name},優惠價 ${item.price} 元`}
            style={({ pressed }) => [styles.productCard, pressed && styles.pressed]}
          >
            <Image
              source={item.image}
              style={styles.productImage}
              accessible
              accessibilityLabel={`${item.name} 商品照片`}
            />
            <View style={styles.body}>
              <AppText variant="bodyStrong" numberOfLines={1}>
                {item.name}
              </AppText>
              <PriceTag price={item.price} originalPrice={item.originalPrice} size="sm" style={styles.price} />
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <GoodInfo modalVisible={modalVisible} setModalVisible={setModalVisible} data={selectGood} />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    columnGap: spacing.md,
    paddingBottom: spacing.sm,
  },
  productCard: {
    width: 160,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow.soft,
  },
  pressed: {
    opacity: 0.9,
  },
  productImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  body: {
    padding: spacing.md,
    rowGap: spacing.xs,
  },
  price: {
    marginTop: 2,
  },
});

export default RecommendGoods;
