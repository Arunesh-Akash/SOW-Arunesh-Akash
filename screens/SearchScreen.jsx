import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { launchImageLibrary } from "react-native-image-picker";
import { Easing } from 'react-native';

const SUGGESTIONS = [
  "Over the counter drugs",
  "Safe for children",
  "Pregnancy safe",
  "Halal certified",
];

const keywords = ["Drug name", "Code", "Symptoms", "Brand"];

const ScrollUpPlaceholder = () => {
  const translateY = useRef(new Animated.Value(0)).current;
  const itemHeight = 20; 
  const numberOfItems = keywords.length;
  const totalHeight = itemHeight * numberOfItems;
  const duration = 3000; 

  useEffect(() => {
    let isMounted = true;

    const animate = () => {
      Animated.sequence([
        Animated.delay(1000), 
        Animated.timing(translateY, {
          toValue: -totalHeight,
          duration,
          useNativeDriver: true,
          easing: Easing.linear,
        }),
      ]).start(() => {
        if (!isMounted) return;
        translateY.setValue(0);
        animate();
      });
    };

    animate();

    return () => {
      isMounted = false;
    };
  }, [translateY, totalHeight, duration]);

  const displayKeywords = [...keywords, ...keywords];

  return (
    <View style={{ flexDirection: "row", flex: 1, alignItems: "center" }}>
      <Text style={{ color: "#999", fontSize: 16 }}>Search by </Text>
      <View
        style={{
          height: itemHeight,
          overflow: "hidden",
          justifyContent: "flex-start",
          flex: 1,
        }}
      >
        <Animated.View
          style={{
            transform: [{ translateY }],
          }}
        >
          {displayKeywords.map((word, idx) => (
            <Text
              key={idx}
              style={{ color: "#999", fontSize: 16, lineHeight: itemHeight }}
              numberOfLines={1}
            >
              {word}
            </Text>
          ))}
        </Animated.View>
      </View>
    </View>
  );
};

export default function DrugSearchScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [imageUri, setImageUri] = useState(null);

  const handleSuggestionPress = (suggestion) => {
    if (suggestion === "Safe for children") {
      navigation.navigate("Safeforchild");
    }
  };

  const handleImageUpload = () => {
    launchImageLibrary({ mediaType: "photo" }, (response) => {
      if (response && response.assets && response.assets.length > 0) {
        setImageUri(response.assets[0].uri);
      }
    });
  };

  return (
    <View className="flex-1 bg-white">
      
      <View className="flex-row items-center pt-6 pb-2">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="pl-4 pr-2"
        >
          <Icon name="arrow-left" size={22} color="#28344C" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
          <Text className="text-xl font-bold text-gray-800">Search Drugs</Text>
        </View>
      </View>

     
      <TouchableOpacity className="flex-row items-center mx-4 mt-2 bg-gray-100 rounded-full py-3 px-4" onPress={() => {navigation.navigate("Safeforchild")}}>
        <View style={{ marginRight: 12 }}>
          <Icon name="search" size={20} color="#28344C" />
        </View>
        <ScrollUpPlaceholder />
      </TouchableOpacity>

      
      <TouchableOpacity
        className="flex-row items-center bg-white border border-gray-200 w-28 rounded-full mx-4 mt-4 py-2 px-4"
        onPress={handleImageUpload}
      >
        <Icon name="image" size={20} color="#324272" />
        <Text className="ml-2 text-gray-800">Upload</Text>
      </TouchableOpacity>

      
      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          className="h-24 w-24 rounded-lg self-center mt-4"
        />
      )}

      {/* Suggestions */}
      <View className="mt-6 mx-4">
        <Text className="text-lg font-bold mb-2">Suggestions</Text>
        <View className="flex-row flex-wrap p-2 rounded-lg border-2 border-yellow-400">
          {SUGGESTIONS.map((s) => (
            <TouchableOpacity onPress={() => handleSuggestionPress(s)} key={s}>
              <View className="bg-gray-100 rounded-full px-4 py-2 mr-2 mb-2">
                <Text className="text-gray-800">{s}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}
