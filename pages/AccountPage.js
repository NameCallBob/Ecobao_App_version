import React from 'react';
import { View, Image, ScrollView, StyleSheet, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import AccountItem from '../components/account/AccountItem';
import { ScreenContainer, AppText, Card, Divider } from '../components/ui';
import { account } from '../data/seed';
import { ROUTES } from '../navigation/routes';
import { colors, radius, spacing } from '../theme';

/**
 * AccountPage — 個人頁:個人資訊 + 惜食統計 + 功能列
 */
function AccountPage() {
  const navigation = useNavigation();

  const menu = [
    { key: 'orders', icon: 'receipt-outline', text: '我的訂單', onPress: () => navigation.navigate(ROUTES.ORDERS) },
    { key: 'invite', icon: 'person-add-outline', text: '邀請親友', onPress: () => {} },
    { key: 'coupon', icon: 'pricetag-outline', text: '各式優惠', onPress: () => {} },
    {
      key: 'help',
      icon: 'help-circle-outline',
      text: '幫助',
      onPress: () => Linking.openURL('https://greeneattasty.my.canva.site/ecobaogreenisgreat'),
    },
  ];

  return (
    <ScreenContainer edges={['top']} padding="lg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.profile}>
          <Image
            source={account.image}
            style={styles.avatar}
            accessible
            accessibilityLabel={`${account.name} 的頭像`}
          />
          <View style={styles.profileText}>
            <AppText variant="h2">{account.name}</AppText>
            <AppText variant="label" color="muted">
              {account.email}
            </AppText>
          </View>
        </View>

        <Card padding="lg" elevation="soft" style={styles.statsCard}>
          <View style={styles.stat}>
            <Icon name="fast-food-outline" size={22} color={colors.primary} />
            <AppText variant="h2" color="primary" style={styles.statValue}>
              {account.savedMeals}
            </AppText>
            <AppText variant="caption" color="muted">
              拯救餐數
            </AppText>
          </View>
          <Divider orientation="vertical" inset={spacing.sm} />
          <View style={styles.stat}>
            <Icon name="leaf-outline" size={22} color={colors.primary} />
            <AppText variant="h2" color="primary" style={styles.statValue}>
              {account.co2Saved}
            </AppText>
            <AppText variant="caption" color="muted">
              累積減碳
            </AppText>
          </View>
        </Card>

        <Card padding="none" elevation="soft" style={styles.menuCard}>
          {menu.map((item, index) => (
            <View key={item.key}>
              <AccountItem iconName={item.icon} text={item.text} onPress={item.onPress} />
              {index < menu.length - 1 ? <Divider inset={spacing.md} spacingV={0} /> : null}
            </View>
          ))}
        </Card>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing['2xl'],
    rowGap: spacing.lg,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.lg,
    marginTop: spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    resizeMode: 'cover',
  },
  profileText: {
    rowGap: spacing.xs,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: radius.lg,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    rowGap: spacing.xs,
  },
  statValue: {
    marginTop: spacing.xs,
  },
  menuCard: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
});

export default AccountPage;
