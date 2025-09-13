import React, { useEffect, useRef } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Animated,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "react-native-image-picker";
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';
import { Easing } from "react-native";

const keywords = ["Drug name", "Code", "Symptoms", "Brand"];

const ScrollUpSearchBar = ({ onSearchPress }) => {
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
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onSearchPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "white",
        borderRadius: 9999,
        paddingVertical: 12,
        paddingHorizontal: 20,
        flex: 1,
        shadowColor: "#222",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
      }}
    >
     
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: "#F5F5F5", 
          justifyContent: "center",
          alignItems: "center",
          marginRight: 10,
          shadowColor: "#222",    
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.07,
          shadowRadius: 5,
          elevation: 2,
        }}
      >
        
         <Image
              source={require("../assets/search.png")}
              style={{
                width: 50,
                height: 50,
                marginRight:10
              }}
            />
      </View>

      <Text style={{ color: "#999", fontSize: 16, lineHeight: itemHeight }}>
        Search by{" "}
      </Text>
      <View
        style={{
          height: itemHeight,
          overflow: "hidden",
          justifyContent: "flex-start",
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
            >
              {word}
            </Text>
          ))}
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

const handleImageUpload = () => {
  ImagePicker.launchImageLibrary({ mediaType: "photo" }, (response) => {
    if (response.assets && response.assets.length > 0) {
      setSelectedImage(response.assets.uri);
    }
  });
};

export default function App() {
  const navigation = useNavigation();
  const goToDrugSearch = () => {
    navigation.navigate("Search");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
       
        <View
          className="bg-[#F5F5F5] rounded-b-3xl px-6 pb-8 pt-6 shadow"
          style={{
            shadowColor: "#222",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.09,
            shadowRadius: 12,
            elevation: 3,
          }}
        >
          <View className="flex-row justify-between items-center mb-2">
            <Image source={require("../assets/Rectangle.png")} className="w-8 h-10" />
            <Image source={require("../assets/avatar.png")} className="w-10 h-10 rounded-full" />
          </View>

          {/* Greeting */}
          <View className="mt-4">
            <Text className="text-base text-gray-500 mb-1">Good Morning!</Text>
            <Text className="text-xl font-bold text-black mb-4">Ahmed Abdulla</Text>
          </View>

         
          <View className="flex-row items-center">
            <ScrollUpSearchBar onSearchPress={goToDrugSearch} />

            <TouchableOpacity className="ml-3" onPress={handleImageUpload} activeOpacity={1}>
              <View
                className="bg-white rounded-full p-3 shadow"
                style={{
                  shadowColor: "#222",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 5,
                  elevation: 2,
                }}
              >
                <Image source={require("../assets/album.png")} className="w-7 h-7" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

      
        <View className="mt-7 px-6 space-y-5">
         
          <View
            className="relative bg-[#F7F9FC] rounded-2xl flex-row items-center"
            style={{
              paddingLeft: 24,
              paddingRight: 24,
              paddingTop: 20,
              paddingBottom: 24,
              width: 340,
              height: 180,
              shadowColor: "#222",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.09,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Image
              source={require("../assets/back.png")}
              style={{
                position: "absolute",
                right: -1,
                top: 16,
                width: 110,
                height: 120,
                resizeMode: "contain",
                zIndex: 0,
              }}
            />
            <View style={{ flex: 1, zIndex: 10 }}>
              <Text className="text-lg font-bold text-black mb-2">List of UPP Drugs</Text>
              <Text
                className="text-[14px] font-light text-[#111315] leading-[21px]"
                style={{ width: 180 }}
                numberOfLines={2}
              >
                A list of trusted medicines used in hospitals and clinics
              </Text>
            </View>
            <Image
              source={require("../assets/drug.png")}
              style={{ width: 60, height: 80, marginLeft: 6, zIndex: 10 }}
              resizeMode="contain"
            />
          </View>

        
          <View
            className="relative bg-[#FFF5E9] rounded-2xl flex-row items-center"
            style={{
              paddingLeft: 24,
              paddingRight: 24,
              paddingTop: 20,
              paddingBottom: 24,
              width: 340,
              height: 180,
              shadowColor: "#222",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.09,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Image
              source={require("../assets/back.png")}
              style={{
                position: "absolute",
                right: -1,
                top: 16,
                width: 110,
                height: 120,
                resizeMode: "contain",
                zIndex: 0,
              }}
            />
            <View style={{ flex: 1, zIndex: 10 }}>
              <Text className="text-lg font-bold text-black mb-2">List of OTC Drugs</Text>
              <Text
                className="text-[14px] font-light text-[#111315] leading-[21px]"
                style={{ width: 180 }}
                numberOfLines={2}
              >
                A list of trusted medicines used in hospitals and clinics
              </Text>
            </View>
            <Image
              source={require("../assets/drug.png")}
              style={{ width: 60, height: 80, marginLeft: 6, zIndex: 10 }}
              resizeMode="contain"
            />
          </View>
        </View>
      </ScrollView>

      
      <View
        className="flex-row justify-between items-center bg-white px-8 py-4 rounded-xl absolute bottom-0 left-0 right-0 shadow rounded-b-3xl"
        style={{
          shadowColor: "#222",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.13,
          shadowRadius: 10,
          elevation: 10,
        }}
      >
        
        <TouchableOpacity className="items-center">
          <Image source={require("../assets/House.png")} className="w-6 h-6 mb-1" />
          <Text className="text-xs text-[#0057FF] font-medium">Home</Text>
        </TouchableOpacity>

        
        <TouchableOpacity
          className="w-16 h-16 rounded-full absolute left-1/2 -translate-x-1/2 flex items-center justify-center shadow-lg"
          style={{ top: -32, alignItems: "center", justifyContent: "center" }}
        >
          <Image source={require("../assets/scan.png")} className="w-18 h-18" />
        </TouchableOpacity>

       
        <TouchableOpacity className="items-center">
          <Image source={require("../assets/JarLabel.png")} className="w-6 h-6 mb-1" />
          <Text className="text-xs text-gray-400">Prescription</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
