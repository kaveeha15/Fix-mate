import { BG } from "@/constants/Colors";
import { servicesIcons } from "@/constants/icon";
import Ionicons from "@react-native-vector-icons/ionicons";
import MaterialIcons from "@react-native-vector-icons/material-icons";
import React, { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { services } from "../../constants/data";

// For props that don't accept className (icon and placeholder colors)
const COLORS = {
  navy: "#141F66",
  muted: "#6B7280",
  white: "#FFFFFF",
};

const Home = () => {
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(search)
  );

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: BG }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="pb-8"
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-2">
          <View className="flex-row items-center gap-2">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#141F66]">
              <Ionicons name="home" size={20} color={COLORS.white} />
            </View>
            <Text className="text-lg font-extrabold tracking-widest text-[#141F66]">
              FIXMATE
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              className="h-11 w-11 items-center justify-center rounded-full border border-indigo-100 bg-white"
            >
              <Ionicons name="notifications-outline" size={20} color={COLORS.navy} />
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Profile"
              className="h-11 w-11 items-center justify-center rounded-full bg-indigo-200"
            >
              <Ionicons name="person" size={20} color={COLORS.navy} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Greeting */}
        <View className="mt-7 px-5">
          <Text className="text-sm text-gray-500">Good to see you 👋</Text>
          <Text className="mt-1 text-[28px] font-bold leading-9 text-[#080808]">
            All your services{"\n"}in one place
          </Text>
        </View>

        {/* Search bar */}
        <View className="mx-5 mt-5 h-14 flex-row items-center gap-3 rounded-2xl border border-indigo-100 bg-white pl-4 pr-2">
          <Ionicons name="search" size={20} color={COLORS.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search for a service"
            placeholderTextColor={COLORS.muted}
            returnKeyType="search"
            className="h-full flex-1 py-0 text-[15px] text-[#141F66]"
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery("")}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Ionicons name="close-circle" size={20} color={COLORS.muted} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Filter services"
            className="h-10 w-10 items-center justify-center rounded-xl bg-[#141F66]"
          >
            <Ionicons name="options-outline" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Service chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          className="mt-5"
          contentContainerClassName="gap-3 px-5"
        >
          {filteredServices.map((service) => (
            <TouchableOpacity
              key={service.title}
              activeOpacity={0.7}
              accessibilityRole="button"
              className="h-11 flex-row items-center gap-2 rounded-full bg-indigo-100 px-4"
            >
              {servicesIcons[service.iconName as keyof typeof servicesIcons]?.()}
              <Text className="text-xs font-semibold text-indigo-950">
                {service.title}
              </Text>
            </TouchableOpacity>
          ))}
          {filteredServices.length === 0 && (
            <Text className="py-3 text-sm text-gray-500">No services found</Text>
          )}
        </ScrollView>

        {/* Hero banner */}
        <View className="mx-5 mt-6 flex-row items-center gap-4 overflow-hidden rounded-3xl bg-[#141F66] p-5">
          {/* Decorative circle */}
          <View className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10" />

          <View className="flex-1">
            <Text className="text-[22px] font-bold leading-7 text-white">
              Smart Home Repair & Service Platform
            </Text>
            <Text className="mt-2 text-sm leading-5 text-indigo-200">
              Find trusted professionals for your home repair needs.
            </Text>
            <TouchableOpacity
              activeOpacity={0.8}
              accessibilityRole="button"
              className="mt-4 flex-row items-center gap-2 self-start rounded-full bg-white px-4 py-3"
            >
              <Text className="text-xs font-bold text-[#141F66]">Book a service</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          {/* Swap for <Image /> when your artwork is ready */}
          <View className="h-24 w-20 items-center justify-center rounded-2xl bg-white/10">
            <MaterialIcons name="home-repair-service" size={44} color={COLORS.white} />
          </View>
        </View>

        {/* Section heading */}
        <View className="mx-5 mt-7 flex-row items-center justify-between">
          <Text className="text-lg font-bold text-indigo-950">What needs fixing?</Text>
          <TouchableOpacity hitSlop={12} accessibilityRole="button">
            <Text className="text-sm font-semibold text-indigo-600">See all</Text>
          </TouchableOpacity>
        </View>

        {/* Verified technicians card */}
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          className="mx-5 mt-4 flex-row items-center gap-4 rounded-2xl bg-[#141F66] p-5"
        >
          <View className="h-12 w-12 items-center justify-center rounded-full bg-white/10">
            <MaterialIcons name="verified" size={26} color={COLORS.white} />
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-white">Verified Technicians</Text>
            <Text className="mt-1 text-xs text-indigo-200">Trusted & Professional</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;