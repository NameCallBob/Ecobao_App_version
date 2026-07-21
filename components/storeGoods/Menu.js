import React, { useState } from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { AppText, PriceTag, SectionHeading, Divider } from '../ui';
import GoodInfo from './GoodInfo';
import { colors, radius, spacing } from '../../theme';

/**
 * Menu — 本店剩食餐點清單
 * @param {Array} products  由 StorePage 傳入(來自 seed)
 */
function Menu({ products = [] }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectGood, setSelectGood] = useState(null);

  const openGood = (item) => {
    setSelectGood(item);
    setModalVisible(true);
  };

  return (
    <View>
      <SectionHeading title="本店惜食餐點" icon="restaurant-outline" />
      <View>
        {products.map((item, index) => (
          <View key={item.id}>
            <Pressable
              onPress={() => openGood(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.name},優惠價 ${item.price} 元`}
              style={({ pressed }) => [styles.mealItem, pressed && styles.pressed]}
            >
              <View style={styles.mealText}>
                <AppText variant="subtitle" numberOfLines={1}>
                  {item.name}
                </AppText>
                {item.desc ? (
                  <AppText variant="caption" color="muted" numberOfLines={1} style={styles.desc}>
                    {item.desc}
                  </AppText>
                ) : null}
                <PriceTag price={item.price} originalPrice={item.originalPrice} size="sm" style={styles.price} />
              </View>
              <Image
                source={item.image}
                style={styles.itemImage}
                accessible
                accessibilityLabel={`${item.name} 商品照片`}
              />
            </Pressable>
            {index < products.length - 1 ? <Divider spacingV={spacing.xs} /> : null}
          </View>
        ))}
      </View>
      <GoodInfo modalVisible={modalVisible} setModalVisible={setModalVisible} data={selectGood} />
    </View>
  );
}

const styles = StyleSheet.create({
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    columnGap: spacing.md,
  },
  pressed: {
    opacity: 0.85,
  },
  mealText: {
    flex: 1,
    rowGap: 2,
  },
  desc: {
    marginTop: 2,
  },
  price: {
    marginTop: spacing.xs,
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: radius.md,
    resizeMode: 'cover',
  },
});

export default Menu;
