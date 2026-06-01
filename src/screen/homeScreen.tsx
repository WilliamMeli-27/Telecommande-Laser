import React, { useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useIR } from '../hooks/useIR';

const { width, height } = Dimensions.get('window');
const wp = (percent: number) => (width * percent) / 100;
const hp = (percent: number) => (height * percent) / 100;
const dpadSize = wp(78);

const HomeScreen = () => {
  const {
    irAvailable,
    selectedBrand,
    power,
    volumeUp,
    volumeDown,
    channelUp,
    channelDown,
    mute,
    source,
    menu,
    ok,
    back,
    up,
    down,
    left,
    right,
  } = useIR();

  useEffect(() => {
    console.log('=== DIAGNOSTIC IR ===');
    console.log('Émetteur IR disponible :', irAvailable);
    console.log('Marque sélectionnée :', selectedBrand.brand);
    console.log('====================');
  }, [irAvailable, selectedBrand.brand]);

  const pressableStyle = (style: any) => ({ pressed }: { pressed: boolean }) => [
    style,
    pressed && styles.pressed,
  ];

  const onPressButton = (action: string) => {
    console.log('ACTION =>', action);
    //Alert.alert('Télécommande', `Bouton : ${action}`);
  };

  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ================= HEADER ================= */}

        <View style={styles.header}>
          <Pressable
            style={pressableStyle({})}
            onPress={menu}>
            <Text style={styles.headerIcon}>⚙</Text>
          </Pressable>

          <Text style={styles.title}>
            REMOTE CONTROL
          </Text>

          <Pressable
            style={pressableStyle({})}
            onPress={power}>
            <Text style={styles.power}>⏻</Text>
          </Pressable>
        </View>

        {/* ================= DEVICE CARD ================= */}

        <Pressable
          style={pressableStyle(styles.deviceCard)}
          onPress={() => onPressButton('DEVICE_CARD')}>
          <View style={styles.deviceIcon}>
            <Text style={styles.deviceEmoji}>🎬</Text>
          </View>

          <View>
            <Text style={styles.deviceLabel}>
              LIVING ROOM TV
            </Text>

            <Text style={styles.deviceTitle}>
              Succession - S04 E10
            </Text>
          </View>
        </Pressable>

        {/* ================= DPAD ================= */}

        <View style={styles.dpadWrapper}>
          <View style={styles.dpad}>

            <Pressable
              style={pressableStyle([styles.arrowBtn, styles.up])}
              onPress={up}>
              <Text style={styles.arrowText}>⌃</Text>
            </Pressable>

            <Pressable
              style={pressableStyle([styles.arrowBtn, styles.down])}
              onPress={down}>
              <Text style={styles.arrowText}>⌄</Text>
            </Pressable>

            <Pressable
              style={pressableStyle([styles.arrowBtn, styles.left])}
              onPress={left}>
              <Text style={styles.arrowText}>‹</Text>
            </Pressable>

            <Pressable
              style={pressableStyle([styles.arrowBtn, styles.right])}
              onPress={right}>
              <Text style={styles.arrowText}>›</Text>
            </Pressable>

            <Pressable
              style={pressableStyle(styles.okButton)}
              onPress={ok}>
              <Text style={styles.okText}>OK</Text>
            </Pressable>
          </View>
        </View>

        {/* ================= MEDIA ================= */}

        <View style={styles.mediaContainer}>
          {/* VOLUME */}

          <View style={styles.sideContainer}>
            <Text style={styles.sideLabel}>VOL</Text>

            <View style={styles.verticalControl}>
              <Pressable
                style={pressableStyle({})}
                onPress={volumeUp}>
                <Text style={styles.controlText}>＋</Text>
              </Pressable>

              <View style={styles.line} />

              <Pressable
                style={pressableStyle({})}
                onPress={volumeDown}>
                <Text style={styles.controlText}>－</Text>
              </Pressable>
            </View>
          </View>

          {/* CENTER */}

          <View style={styles.centerMedia}>
            <Pressable
              style={pressableStyle(styles.smallCircle)}
              onPress={back}>
              <Text style={styles.mediaText}>⏪</Text>
            </Pressable>

            <Pressable
              style={pressableStyle(styles.playButton)}
              onPress={power}>
              <Text style={styles.playText}>▶</Text>
            </Pressable>

            <Pressable
              style={pressableStyle(styles.smallCircle)}
              onPress={source}>
              <Text style={styles.mediaText}>⏩</Text>
            </Pressable>
          </View>

          {/* CHANNEL */}

          <View style={styles.sideContainer}>
            <Text style={styles.sideLabel}>CH</Text>

            <View style={styles.verticalControl}>
              <Pressable
                style={pressableStyle({})}
                onPress={channelUp}>
                <Text style={styles.controlText}>⌃</Text>
              </Pressable>

              <View style={styles.line} />

              <Pressable
                style={pressableStyle({})}
                onPress={channelDown}>
                <Text style={styles.controlText}>⌄</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* ================= NUMBER PAD ================= */}

        <View style={styles.grid}>
          {numbers.map((n) => (
            <Pressable
              key={n}
              style={pressableStyle(styles.gridButton)}
              onPress={() => onPressButton(`NUMBER_${n}`)}>
              <Text style={styles.gridText}>{n}</Text>
            </Pressable>
          ))}

          {/* MUTE */}

          <Pressable
            style={pressableStyle(styles.darkButton)}
            onPress={mute}>
            <Text style={styles.darkIcon}>🔇</Text>

            <Text style={styles.darkLabel}>
              MUTE
            </Text>
          </Pressable>

          {/* 0 */}

          <Pressable
            style={pressableStyle(styles.gridButton)}
            onPress={() => onPressButton('NUMBER_0')}>
            <Text style={styles.gridText}>0</Text>
          </Pressable>

          {/* SOURCE */}

          <Pressable
            style={pressableStyle(styles.darkButton)}
            onPress={source}>
            <Text style={styles.darkIcon}>⇆</Text>

            <Text style={styles.darkLabel}>
              SOURCE
            </Text>
          </Pressable>
        </View>

        {/* ================= BOTTOM BUTTONS ================= */}

        <View style={styles.bottomButtons}>
          <Pressable
            style={pressableStyle(styles.bottomButton)}
            onPress={menu}>
            <Text style={styles.bottomText}>MENU</Text>
          </Pressable>

          <Pressable
            style={pressableStyle(styles.bottomButton)}
            onPress={back}>
            <Text style={styles.bottomText}>BACK</Text>
          </Pressable>

          <Pressable
            style={pressableStyle(styles.bottomButton)}
            onPress={power}>
            <Text style={styles.bottomText}>HOME</Text>
          </Pressable>
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      {/* ================= TAB BAR ================= */}

      <View style={styles.tabBar}>
        <Pressable
          style={pressableStyle(styles.activeTab)}
          onPress={() => onPressButton('TAB_REMOTE')}>
          <Text style={styles.tabIcon}>📡</Text>

          <Text style={styles.activeTabText}>
            Remote
          </Text>
        </Pressable>

        <Pressable
          style={pressableStyle(styles.tab)}
          onPress={() => onPressButton('TAB_DEVICES')}>
          <Text style={styles.tabIcon}>🖥</Text>

          <Text style={styles.tabText}>
            Devices
          </Text>
        </Pressable>

        <Pressable
          style={pressableStyle(styles.tab)}
          onPress={() => onPressButton('TAB_MACROS')}>
          <Text style={styles.tabIcon}>⚡</Text>

          <Text style={styles.tabText}>
            Macros
          </Text>
        </Pressable>

        <Pressable
          style={pressableStyle(styles.tab)}
          onPress={() => onPressButton('TAB_HISTORY')}>
          <Text style={styles.tabIcon}>🕘</Text>

          <Text style={styles.tabText}>
            History
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const BG = '#08080C';
const CARD = '#1A1A22';
const CARD2 = '#2B2B35';
const RED = '#D90416';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingBottom: hp(12),
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(6),
    paddingTop: hp(3),
  },

  title: {
    color: '#FFF',
    fontSize: wp(6),
    letterSpacing: 3,
    fontWeight: '700',
  },

  headerIcon: {
    color: '#FFF',
    fontSize: wp(6),
  },

  pressed: {
    opacity: 0.65,
    transform: [{ scale: 0.98 }],
  },

  power: {
    color: RED,
    fontSize: wp(7),
  },

  deviceCard: {
    marginTop: hp(3),
    marginHorizontal: wp(6),
    backgroundColor: '#12121A',
    borderRadius: wp(6),
    padding: wp(5),
    flexDirection: 'row',
    alignItems: 'center',
  },

  deviceIcon: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(4),
    backgroundColor: '#33333D',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(4),
  },

  deviceEmoji: {
    fontSize: wp(6),
  },

  deviceLabel: {
    color: '#8AB4FF',
    fontSize: wp(3),
    marginBottom: hp(0.5),
  },

  deviceTitle: {
    color: '#FFF',
    fontSize: wp(5),
    fontWeight: '500',
  },

  dpadWrapper: {
    alignItems: 'center',
    marginTop: hp(4),
  },

  dpad: {
    width: dpadSize,
    height: dpadSize,
    borderRadius: dpadSize / 2,
    backgroundColor: '#24242A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  okButton: {
    width: dpadSize * 0.34,
    height: dpadSize * 0.34,
    borderRadius: dpadSize * 0.17,
    backgroundColor: '#34343D',
    justifyContent: 'center',
    alignItems: 'center',
  },

  okText: {
    color: '#FFF',
    fontSize: wp(6.5),
    fontWeight: '600',
  },

  arrowBtn: {
    position: 'absolute',
  },

  up: {
    top: dpadSize * 0.14,
  },

  down: {
    bottom: dpadSize * 0.14,
  },

  left: {
    left: dpadSize * 0.14,
  },

  right: {
    right: dpadSize * 0.14,
  },

  arrowText: {
    color: '#FFF',
    fontSize: wp(10),
  },

  mediaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(4),
    paddingHorizontal: wp(6),
    alignItems: 'center',
  },

  sideContainer: {
    alignItems: 'center',
  },

  sideLabel: {
    color: '#AAA',
    marginBottom: hp(1),
    fontSize: wp(4),
  },

  verticalControl: {
    width: wp(17),
    height: hp(20),
    borderRadius: wp(10),
    backgroundColor: CARD,
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  line: {
    width: wp(10),
    height: 1,
    backgroundColor: '#444',
  },

  controlText: {
    color: '#FFF',
    fontSize: wp(7),
  },

  centerMedia: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  smallCircle: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: CARD2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mediaText: {
    color: '#FFF',
    fontSize: wp(6.5),
  },

  playButton: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: RED,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: wp(3),
  },

  playText: {
    color: '#FFF',
    fontSize: wp(8),
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: wp(6),
    marginTop: hp(4),
  },

  gridButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: CARD,
    borderRadius: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(2),
  },

  gridText: {
    color: '#FFF',
    fontSize: wp(7),
  },

  darkButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#05050A',
    borderRadius: wp(5),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(2),
    borderWidth: 1,
    borderColor: '#1D1D24',
  },

  darkIcon: {
    fontSize: wp(7),
    color: '#FFF',
  },

  darkLabel: {
    marginTop: hp(1),
    color: '#BBB',
    fontSize: wp(3.2),
  },

  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(6),
    marginTop: hp(1),
  },

  bottomButton: {
    backgroundColor: CARD,
    paddingVertical: hp(2),
    paddingHorizontal: wp(6),
    borderRadius: wp(8),
  },

  bottomText: {
    color: '#FFF',
    fontSize: wp(4.5),
  },

  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(11),
    backgroundColor: '#1B1B20',
    borderTopWidth: 1,
    borderTopColor: '#333',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  activeTab: {
    backgroundColor: RED,
    width: wp(20),
    height: hp(7),
    borderRadius: wp(4),
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeTabText: {
    color: '#FFF',
    fontSize: wp(3),
    marginTop: hp(0.3),
  },

  tab: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabIcon: {
    fontSize: wp(6),
  },

  tabText: {
    color: '#BBB',
    fontSize: wp(3),
    marginTop: hp(0.3),
  },

  spacer: {
    height: hp(16),
  },
});