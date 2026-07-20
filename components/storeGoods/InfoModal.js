import React from 'react';
import { View, Modal, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { AppText, Divider, RatingBadge } from '../ui';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * InfoModal — 店家資訊 bottom sheet(地址 / 打烊 / 評分 / 取餐)
 */
function InfoModal({ modalVisible, setModalVisible, data }) {
  if (!data) return null;

  const close = () => setModalVisible(false);

  const Row = ({ icon, children }) => (
    <View style={styles.infoRow}>
      <Icon name={icon} size={22} color={colors.primary} style={styles.rowIcon} />
      <AppText variant="body" style={styles.rowText}>
        {children}
      </AppText>
    </View>
  );

  return (
    <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={close}>
      <Pressable style={styles.backdrop} onPress={close}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.handle} />
          <Pressable
            onPress={close}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="關閉"
            style={styles.closeBtn}
          >
            <Icon name="close" size={22} color={colors.textMuted} />
          </Pressable>

          <AppText variant="h2">{data.name}</AppText>
          <AppText variant="label" color="muted" style={styles.type}>
            {data.type}
          </AppText>

          <Divider spacingV={spacing.md} />
          <Row icon="location-outline">{data.address}</Row>
          <Row icon="time-outline">打烊時間:{data.closingTime}</Row>
          {data.pickup ? <Row icon="bag-handle-outline">取餐時段:{data.pickup}</Row> : null}
          <View style={styles.infoRow}>
            <Icon name="star-outline" size={22} color={colors.primary} style={styles.rowIcon} />
            <RatingBadge rating={data.rating} count={data.score} appearance="plain" />
          </View>
          {data.tel ? <Row icon="call-outline">{data.tel}</Row> : null}
          <Divider spacingV={spacing.md} />

          <AppText variant="caption" color="muted">
            本店開立紙本發票,肉品原產地資訊標示於餐點描述中。感謝您以行動支持惜食,一起減少食物浪費。
          </AppText>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlay,
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.xl,
    paddingBottom: spacing['2xl'],
    ...shadow.lift,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: radius.full,
    backgroundColor: colors.borderStrong,
    marginBottom: spacing.md,
  },
  closeBtn: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    zIndex: 1,
  },
  type: {
    marginTop: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    columnGap: spacing.md,
  },
  rowIcon: {
    width: 24,
    textAlign: 'center',
  },
  rowText: {
    flex: 1,
  },
});

export default InfoModal;
