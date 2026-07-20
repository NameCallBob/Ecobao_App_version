import React from 'react';
import { View, Image, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppText, Badge, RatingBadge } from '../ui';
import { ROUTES } from '../../navigation/routes';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * StoreList — 查看店家清單(垂直)
 * 注意:改為在 ScrollView 內以 map 呈現,避免巢狀 VirtualizedList 警告
 * (HomePage 外層已是 ScrollView)。
 */
const StoreList = ({ data }) => {
  const navigation = useNavigation();
  const handlePress = (id) => navigation.navigate(ROUTES.STORE, { id });

  if (!data) return null;

  return (
    <View style={styles.storeContainer}>
      {data.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => handlePress(item.id)}
          accessibilityRole="button"
          accessibilityLabel={`${item.name},評分 ${item.rating}`}
          style={({ pressed }) => [styles.storeCard, pressed && styles.pressed]}
        >
          <Image
            source={item.image}
            style={styles.storeImage}
            accessible
            accessibilityLabel={`${item.name} 店家照片`}
          />
          {item.badge ? <Badge tone="accent" label={item.badge} style={styles.badge} /> : null}
          <View style={styles.info}>
            <View style={styles.infoText}>
              <AppText variant="subtitle" numberOfLines={1}>
                {item.name}
              </AppText>
              {item.type ? (
                <AppText variant="caption" color="muted" numberOfLines={1} style={styles.type}>
                  {item.type}
                </AppText>
              ) : null}
            </View>
            <RatingBadge rating={item.rating} count={item.ratingCount} />
          </View>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  storeContainer: {
    rowGap: spacing.lg,
  },
  storeCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow.card,
  },
  pressed: {
    opacity: 0.92,
  },
  storeImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    columnGap: spacing.md,
  },
  infoText: {
    flex: 1,
  },
  type: {
    marginTop: 2,
  },
});

export default StoreList;
