import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity, Image } from "react-native";
import Icon from "react-native-vector-icons/Feather";

const DRUGS = [
  {
    name: "Delictase",
    dose: "30 mg · Capsule",
    type: "UPP",
    icon: require("../assets/cap.png"), 
  },
  {
    name: "Lariago",
    dose: "250 mg · Tablets",
    type: "",
    icon: require("../assets/tab.png"),
  },
  {
    name: "Nemocid",
    dose: "250 mg/5ml · Oral Suspension",
    type: "UPP",
    icon: require("../assets/syurp.png"),

  },
  {
    name: "Multivitamin (Vitifect Syrup)",
    dose: "Combination · Syrup",
    type: "UPP",
    icon: require("../assets/syurp.png"),

  },
  {
    name: "O.R.S Soluble tablets blackcurrant",
    dose: "176 mg · Dispersible Tablets",
    type: "",
    icon: require("../assets/tab.png"),
   
  },
  {
    name: "Batlor",
    dose: "2.5 mg/5ml · Syrup",
    type: "UPP",
    icon: require("../assets/syurp.png"),
  },
  {
    name: "Cabenuva",
    dose: "200 mg/ml · Suspension",
    type: "",
    icon: require("../assets/inj.png"),
  },
  {
    name: "Tivicay",
    dose: "50 mg · Tablets",
    type: "",
    icon: require("../assets/tab.png"),
  },
];

export default function DrugListScreen({ navigation }) {
  const [query, setQuery] = useState("Safe for children");

  return (
    <View className="flex-1 bg-[#F9FBFD]">
      {/* Header */}
      <View className="flex-row items-center pt-8 pb-2">
        <TouchableOpacity onPress={() => navigation.goBack()} className="pl-4 pr-2">
          <Icon name="arrow-left" size={22} color="#28344C" />
        </TouchableOpacity>
        <View className="flex-1 items-center">
          <Text className="text-xl font-bold text-[#28344C]">Search Drugs</Text>
        </View>
      </View>

      {/* Search bar with preset filter */}
      <View className="mx-4 mt-2 mb-2">
        <View className="flex-row items-center bg-white rounded-full px-4 py-3 shadow">
          <Icon name="search" size={20} color="#28344C" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-800"
            value={query}
            editable={false}
            placeholder="Search by Drug name"
            placeholderTextColor="#999"
          />
        </View>
      </View>

      {/* Tab Section */}
      <View className="flex-row items-center mx-4 mt-2 mb-2 border-b border-gray-200">
        <Text className="text-base font-bold text-[#111315] pb-2 border-b-2 border-black">All</Text>
        {/* Additional tabs can be added here */}
      </View>

      {/* Drug List */}
      <ScrollView className="px-3">
        {DRUGS.map((drug, idx) => (
          <View
            key={drug.name}
            className={`flex-row items-center mb-3 bg-white rounded-2xl px-4 py-3 shadow-lg bg-neutral-200`}
            
          >
            <View>
              <Image source={drug.icon} className="w-7 h-7 mr-3" />
            </View>
            <View className="flex-1 ml-2">
              <Text
                numberOfLines={1}
                className="font-semibold text-[#111315] text-base"
              >
                {drug.name}
              </Text>
              <Text className="text-xs text-gray-500 mt-1">{drug.dose}</Text>
            </View>
            {drug.type === "UPP" ? (
              <View className="bg-[#F4F5F7] px-2 py-1 rounded-full items-center justify-center ml-2">
                <Text className="text-xs font-semibold text-[#111315]">UPP</Text>
              </View>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
