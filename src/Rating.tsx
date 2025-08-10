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
};

const initialData: HeartItem[] = [
  { id: '1', active: true },
  { id: '2', active: true },
  { id: '3', active: true },
  { id: '4', active: false },
  { id: '5', active: false },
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

  const handlePress1 = (index: number) => {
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
          toValue: -80,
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
    ]).start();

    // Toggle active state
    setHearts(prev =>
      prev.map((item, i) =>
        i === index ? { ...item, active: !item.active } : item,
      ),
    );
  };

  const renderItem: ListRenderItem<HeartItem> = ({ item, index }) => (
    <>
      <Pressable
        onPress={() => {
          handlePress1(index);
        }}
      >
        <Animated.View
          style={[
            styles.heartContainer,
            styles.thankyouContainer,
            {
              opacity: thankYouOpacity[index],
              transform: [
                { translateX: thankYouTranslateX[index] },
                { translateY: thankYouTranslateY[index] },
              ],
            },
          ]}
        >
          <Text style={styles.thankYouText}>Yay!</Text>
        </Animated.View>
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
  },
  thankYouText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'green',
  },
  image: {
    width: 30,
    height: 30,
  },
});

export default HeartList;
