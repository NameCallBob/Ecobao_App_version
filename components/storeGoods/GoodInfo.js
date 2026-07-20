import React from 'react';
import { View, Image, Modal, Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { AppText, PriceTag } from '../ui';
import QuantityButton from '../QuantityButton';
import { colors, radius, spacing, shadow } from '../../theme';

/**
 * GoodInfo — 商品加購 bottom sheet(含數量與加入購物車)
 * @param {boolean} modalVisible
 * @param {function} setModalVisible
 * @param {object} data  商品資料
 */
function GoodInfo({ modalVisible, setModalVisible, data }) {
  if (!data) return null;

  return (
    <Modal
      visible={modalVisible}
      animationType="slide"
      transparent
      onRequestClose={() => setModalVisible(false)}
    >
      <Pressable style={styles.backdrop} onPress={() => setModalVisible(false)}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.handle} />
          <Pressable
            onPress={() => setModalVisible(false)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="關閉"
            style={styles.closeBtn}
          >
            <Icon name="close" size={22} color={colors.textMuted} />
          </Pressable>

          {data.image ? (
            <Image
              source={data.image}
              style={styles.image}
              resizeMode="cover"
              accessible
              accessibilityLabel={`${data.name} 商品照片`}
            />
          ) : null}
          <AppText variant="h2" style={styles.title}>
            {data.name}
          </AppText>
          {data.desc ? (
            <AppText variant="body" color="muted" style={styles.desc}>
              {data.desc}
            </AppText>
          ) : null}
          <PriceTag price={data.price} originalPrice={data.originalPrice} size="lg" style={styles.price} />

          <QuantityButton setModalVisible={setModalVisible} />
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
    rowGap: spacing.md,
    ...shadow.lift,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: radius.full,
    backgroundColor: colors.borderStrong,
    marginBottom: spacing.sm,
  },
  closeBtn: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    zIndex: 1,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: radius.lg,
  },
  title: {
    marginTop: spacing.xs,
  },
  desc: {
    marginTop: 2,
  },
  price: {
    marginBottom: spacing.sm,
  },
});

export default GoodInfo;
