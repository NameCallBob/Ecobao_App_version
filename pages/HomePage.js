import React, { useEffect, useState } from 'react';
import { ScrollView, RefreshControl, StyleSheet } from 'react-native';
import Search from '../components/home/Search';
import Recommand from '../components/home/Recommand';
import StoreList from '../components/home/StoreList';
import { ScreenContainer, SectionHeading } from '../components/ui';
import { stores } from '../data/seed';
import { colors, spacing } from '../theme';

/**
 * HomePage — 首頁:搜尋 + 精選店家 + 店家清單(下拉刷新)
 */
const HomePage = () => {
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadStores = () => setData(stores);

  const handleRefresh = () => {
    setRefreshing(true);
    // 純前端 demo:重載 seed 資料
    loadStores();
    setRefreshing(false);
  };

  useEffect(() => {
    loadStores();
  }, []);

  return (
    <ScreenContainer edges={['top']} padding="lg">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        <Search />
        <Recommand />
        <SectionHeading title="附近惜食店家" icon="location-outline" />
        <StoreList data={data} />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing['2xl'],
  },
});

export default HomePage;
