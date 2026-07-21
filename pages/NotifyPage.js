import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ScreenContainer, SectionHeading, AppText, Card } from '../components/ui';
import { notifications } from '../data/seed';
import { colors, radius, spacing } from '../theme';

/**
 * NotifyPage — 通知中心
 */
function NotifyPage() {
  const renderItem = ({ item }) => (
    <Card padding="lg" elevation="soft" style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconWrap}>
          <Icon name="notifications-outline" size={20} color={colors.primary} />
        </View>
        <View style={styles.headerText}>
          <AppText variant="bodyStrong" numberOfLines={1}>
            {item.title}
          </AppText>
          <AppText variant="caption" color="muted">
            來自 {item.from}
          </AppText>
        </View>
        <AppText variant="caption" color="muted">
          {item.date} {item.time}
        </AppText>
      </View>
      <AppText variant="body" color="muted" style={styles.content}>
        {item.content}
      </AppText>
    </Card>
  );

  return (
    <ScreenContainer edges={['top']} padding="lg">
      <SectionHeading title="通知中心" icon="notifications-outline" variant="h1" />
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing['2xl'],
    rowGap: spacing.md,
  },
  card: {
    borderRadius: radius.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    rowGap: 2,
  },
  content: {
    marginTop: spacing.md,
  },
});

export default NotifyPage;
