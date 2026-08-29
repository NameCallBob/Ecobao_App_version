import React, { useEffect, useState } from 'react';
import { View, Image, Pressable, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Search from '../components/home/Search';
import LoadingScreen from '../components/LoadingScreen';
import { ScreenContainer, SectionHeading, AppText, Badge, RatingBadge } from '../components/ui';
import { stores } from '../data/seed';
import { filterStores } from '../lib/search';
import { ROUTES } from '../navigation/routes';
import { colors, radius, spacing, shadow } from '../theme';

/**
 * BrowsePage — 瀏覽:惜食店家 2 欄格
 */
const BrowsePage = () => {
  const navigation = useNavigation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  const visibleStores = filterStores(data, query);

  const handlePress = (id) => navigation.navigate(ROUTES.STORE, { id });

  const renderCategory = ({ item }) => (
    <Pressable
      onPress={() => handlePress(item.id)}
      accessibilityRole="button"
      accessibilityLabel={`${item.name},評分 ${item.rating}`}
      style={({ pressed }) => [styles.categoryItem, pressed && styles.pressed]}
    >
      <Image
        source={item.image}
        style={styles.categoryImage}
        resizeMode="cover"
        accessible
        accessibilityLabel={`${item.name} 店家照片`}
      />
      <Badge tone="accent" label={item.badge} style={styles.badge} />
      <View style={styles.categoryBody}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {item.name}
        </AppText>
        <AppText variant="caption" color="muted" numberOfLines={1} style={styles.type}>
          {item.type}
        </AppText>
        <RatingBadge rating={item.rating} appearance="plain" size="sm" style={styles.rating} />
      </View>
    </Pressable>
  );

  // 模擬 API 延遲(純前端 demo)
  useEffect(() => {
    const timer = setTimeout(() => {
      setData(stores);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ScreenContainer edges={['top']} padding="lg">
      {loading ? (
        <LoadingScreen />
      ) : (
        <>
          <Search title="探索惜食" value={query} onChangeText={setQuery} />
          <SectionHeading
            title={query ? `搜尋結果(${visibleStores.length})` : '熱門惜食店家'}
            icon={query ? 'search-outline' : 'flame-outline'}
          />
          <FlatList
            data={visibleStores}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <AppText variant="body" color="muted" style={styles.empty}>
                找不到符合「{query}」的惜食店家。
              </AppText>
            }
          />
        </>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing['2xl'],
  },
  empty: {
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    columnGap: spacing.md,
  },
  categoryItem: {
    flex: 1,
    marginBottom: spacing.lg,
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
  categoryImage: {
    width: '100%',
    height: 110,
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
  },
  categoryBody: {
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

export default BrowsePage;
