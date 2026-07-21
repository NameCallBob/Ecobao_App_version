import React, { useEffect, useState } from 'react';
import { View, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import RecommendGoods from '../components/storeGoods/RecommendGoods';
import InfoModal from '../components/storeGoods/InfoModal';
import Menu from '../components/storeGoods/Menu';
import LoadingScreen from '../components/LoadingScreen';
import { AppText, Badge, RatingBadge, Divider } from '../components/ui';
import { getStoreById } from '../data/seed';
import { colors, radius, spacing } from '../theme';

/**
 * StorePage — 店家詳情:大圖 + 店名 + 評分,點擊開店家資訊
 */
function StorePage() {
  const route = useRoute();
  const storeId = route.params?.id;
  const [modalVisible, setModalVisible] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 模擬 API 延遲(純前端 demo,依 route id 取 seed)
  useEffect(() => {
    const timer = setTimeout(() => {
      setData(getStoreById(storeId));
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [storeId]);

  if (loading || !data) {
    return (
      <View style={styles.loadingWrap}>
        <LoadingScreen message="正在載入店家資訊…" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.imageWrap}>
        <Image
          source={data.image}
          style={styles.storeImage}
          accessible
          accessibilityLabel={`${data.name} 店家照片`}
        />
        <Badge tone="accent" appearance="solid" label={data.badge} style={styles.heroBadge} />
      </View>

      <View style={styles.body}>
        <Pressable
          onPress={() => setModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="查看店家資訊"
          style={({ pressed }) => [styles.storeInfo, pressed && styles.pressed]}
        >
          <View style={styles.titleRow}>
            <AppText variant="h1" style={styles.storeName}>
              {data.name}
            </AppText>
            <Icon name="information-circle-outline" size={24} color={colors.textMuted} />
          </View>
          <View style={styles.metaRow}>
            <RatingBadge rating={data.rating} count={data.score} />
            <AppText variant="label" color="muted">
              · {data.type}
            </AppText>
          </View>
          <View style={styles.pickupRow}>
            <Icon name="time-outline" size={16} color={colors.primary} />
            <AppText variant="label" color="primary">
              取餐時段 {data.pickup}
            </AppText>
          </View>
        </Pressable>

        <Divider spacingV={spacing.lg} />

        <RecommendGoods products={data.goods} />
        <Menu products={data.goods} />
      </View>

      <InfoModal modalVisible={modalVisible} setModalVisible={setModalVisible} data={data} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingWrap: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing['2xl'],
  },
  imageWrap: {
    position: 'relative',
  },
  storeImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  heroBadge: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
  },
  body: {
    padding: spacing.lg,
  },
  storeInfo: {
    borderRadius: radius.lg,
  },
  pressed: {
    opacity: 0.85,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: spacing.sm,
  },
  storeName: {
    flexShrink: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
    marginTop: spacing.sm,
  },
  pickupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.xs,
    marginTop: spacing.sm,
  },
});

export default StorePage;
