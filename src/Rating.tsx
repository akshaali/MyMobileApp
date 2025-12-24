import React, { useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Pressable,
  Animated,
  ListRenderItem,
  Text,
  Image,
} from 'react-native';

type HeartItem = {
  id: string;
  active: boolean;
  startActive: boolean;
};

const initialData: HeartItem[] = [
  { id: '1', active: true, startActive: true },
  { id: '2', active: true, startActive: true },
  { id: '3', active: true, startActive: false },
  { id: '4', active: false, startActive: false },
  { id: '5', active: false, startActive: false },
];
const HeartList: React.FC = () => {
  // Animated values for each heart
  const [hearts, setHearts] = useState<HeartItem[]>(initialData);

  const thankYouOpacity = useRef(
    hearts.map(() => new Animated.Value(0)),
  ).current;
  const thankYouTranslateX = useRef(
    hearts.map(() => new Animated.Value(0)),
  ).current;
  const thankYouTranslateY = useRef(
    hearts.map(() => new Animated.Value(0)),
  ).current;
  // Animated values for each heart
  const scaleValues = useRef(hearts.map(() => new Animated.Value(1))).current;
  const translateX = useRef(hearts.map(() => new Animated.Value(0))).current;
  const translateY = useRef(hearts.map(() => new Animated.Value(0))).current;
  const lastTapTimeRef = useRef(0);
  const DOUBLE_TAP_DELAY = 300;

  const handleDoubleTap = (index: number) => {
    setHearts(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, active: false, startActive: false } : item,
      ),
    );
  };

  const handlePress = (index: number) => {
    const now = Date.now();
    if (now - lastTapTimeRef.current < DOUBLE_TAP_DELAY) {
      handleDoubleTap(index);
      lastTapTimeRef.current = 0;
      return;
    }
    lastTapTimeRef.current = now;
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleValues[index], {
          toValue: 1.3,
          friction: 3,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.spring(translateX[index], {
          toValue: -10,
          friction: 3,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.timing(translateY[index], {
          toValue: -10,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(thankYouOpacity[index], {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(thankYouTranslateX[index], {
          toValue: -100,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(thankYouTranslateY[index], {
          toValue: -10,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),

      Animated.parallel([
        Animated.spring(scaleValues[index], {
          toValue: 1,
          friction: 3,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.timing(translateX[index], {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY[index], {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(thankYouOpacity[index], {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(thankYouTranslateX[index], {
          toValue: 0,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(thankYouTranslateY[index], {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {});
    // Toggle active state
    setHearts(prev =>
      prev.map((item, i) => (i === index ? { ...item, active: true } : item)),
    );
  };

  const handleStar = (index: number) => {
    setHearts(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, startActive: !item.startActive } : item,
      ),
    );
  };

  const renderItem: ListRenderItem<HeartItem> = ({ item, index }) => (
    <>
      <Pressable onPress={() => handleStar(index)}>
        <Animated.View
          style={[
            styles.thankyouContainer,
            {
              opacity: thankYouOpacity[index],
              transform: [{ translateX: thankYouTranslateX[index] }],
            },
          ]}
        >
          <Image
            source={
              item.startActive
                ? require('./Images/Star_active.png')
                : require('./Images/Star_inactive.png')
            }
            style={[
              styles.client,
              { tintColor: item.startActive ? '#19b670' : undefined },
            ]}
          />
          <Text style={styles.thankYouText}>Client</Text>
        </Animated.View>
      </Pressable>
      <Pressable
        onPress={() => {
          handlePress(index);
        }}
      >
        <Animated.View
          style={[
            styles.heartContainer,
            item.active ? styles.activeCircle : styles.inactiveCircle,
            {
              transform: [
                { scale: scaleValues[index] },
                { translateX: translateX[index] },
                { translateY: translateY[index] },
              ],
            },
          ]}
        >
          <Image
            source={
              item.active
                ? require('./Images/Heart_active.png')
                : require('./Images/Heart_inactive.png')
            }
            style={styles.image}
          />
        </Animated.View>
      </Pressable>
      {item.startActive && (
        <Image
          source={require('./Images/Star_active.png')}
          style={styles.star}
        />
      )}
    </>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={hearts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  listContent: {
    flex: 1,
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 100,
  },
  heartContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    backgroundColor: 'pink',
  },
  heart: {
    borderWidth: 2,
  },
  activeCircle: {
    backgroundColor: '#E0F8E9',
    borderColor: '#A5E6B5',
  },
  inactiveCircle: {
    backgroundColor: 'white',
    borderColor: '#E0E0E0',
  },
  thankyouContainer: {
    position: 'absolute',
    top: '0%',
    left: '20%',
    borderWidth: 2,
    width: 60,
    height: 60,
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0F8E9',
    borderColor: '#A5E6B5',
    boxShadow: '0px 8px 4px rgba(0, 0, 0, 0.1)',
  },
  thankYouText: {
    fontSize: 10,
    fontWeight: '600',
  },
  image: {
    width: 30,
    height: 30,
  },
  star: {
    width: 20,
    height: 20,
    tintColor: '#19b670',
    position: 'absolute',
    top: 45,
    left: 30,
  },
  client: {
    width: 30,
    height: 30,
  },
});

export default HeartList;
