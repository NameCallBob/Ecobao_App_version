import React from 'react';
import { View, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppText, Badge, RatingBadge, SectionHeading } from '../ui';
import { featuredStores } from '../../data/seed';
import { ROUTES } from '../../navigation/routes';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * Recommand — 精選惜食店家(橫向捲動)
 */
function Recommand() {
  const navigation = useNavigation();
  const handlePress = (id) => navigation.navigate(ROUTES.STORE, { id });

  return (
    <View>
      <SectionHeading title="精選惜食店家" icon="leaf-outline" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {featuredStores.map((store) => (
          <Pressable
            key={store.id}
            onPress={() => handlePress(store.id)}
            accessibilityRole="button"
            accessibilityLabel={`${store.name},評分 ${store.rating}`}
            style={({ pressed }) => [styles.storeCard, pressed && styles.pressed]}
          >
            <Image
              source={store.image}
              style={styles.storeImage}
              accessible
              accessibilityLabel={`${store.name} 店家照片`}
            />
            <Badge tone="accent" label={store.badge} style={styles.badge} />
            <View style={styles.info}>
              <AppText variant="subtitle" numberOfLines={1}>
                {store.name}
              </AppText>
              <AppText variant="caption" color="muted" numberOfLines={1} style={styles.type}>
                {store.type}
              </AppText>
              <RatingBadge rating={store.rating} appearance="plain" size="sm" style={styles.rating} />
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing.sm,
    columnGap: spacing.md,
  },
  storeCard: {
    width: 180,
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
  storeImage: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
  },
  info: {
    padding: spacing.md,
    rowGap: 2,
  },
  type: {
    marginTop: 2,
  },
  rating: {
    marginTop: spacing.xs,
  },
});

export default Recommand;
