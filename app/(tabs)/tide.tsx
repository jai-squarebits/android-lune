import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

import { FilterIcon } from "@/components/icons";
import { MainLayout } from "@/components/layouts/MainLayout";
import { LuneModal } from "@/components/ui/LuneModal";
import RangeSlider from "@/components/ui/RangeSlider";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useDebounce } from "@/hooks/use-debounce";
import { useUserListQuery } from "@/hooks/use-user-query";

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get("window");

// Separate Memoized Profile Component for better FlatList performance
const ProfileItem = React.memo(({ item }: { item: any }) => (
  <View style={styles.profilePage}>
    <ImageBackground
      source={item.image}
      style={styles.backgroundImage}
      resizeMode="cover"
    />
  </View>
));

function TideScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  const { registrationData } = useSelector((state: any) => state.auth);

  const [refreshing, setRefreshing] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const [formData, setFormData] = useState({
    minAge: registrationData?.preference?.minAge || 18,
    maxAge: registrationData?.preference?.maxAge || 60,
    minKm: 5,
    maxKm: registrationData?.preference?.radius || 60,
  });

  const scrollY = useRef(new Animated.Value(0)).current;
  const debouncedFormData = useDebounce(formData, 500);

  // React Query for data fetching
  const { data, isLoading, isFetching, refetch } =
    useUserListQuery(debouncedFormData);

  // Memoize processed profiles to avoid re-calculating on every fetch/re-render
  const profiles = useMemo(() => {
    if (!data?.success || !data.data) return [];
    return data.data.map((user: any) => ({
      id: user._id,
      name: user.name || "Anonymous",
      age: user.profile?.age || 18,
      location: user.profile?.location || "Unknown",
      image: user.profile?.avatar
        ? { uri: user.profile.avatar }
        : require("@/assets/images/tide_profile.png"),
    }));
  }, [data]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  // Optimized Scroll Event
  const onScroll = useMemo(
    () =>
      Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
        useNativeDriver: true,
        listener: (event: any) => {
          const offsetY = event.nativeEvent.contentOffset.y;
          const index = Math.round(offsetY / SCREEN_HEIGHT);
          if (index !== activeIndex && index >= 0 && index < profiles.length) {
            setActiveIndex(index);
          }
        },
      }),
    [activeIndex, profiles.length, scrollY],
  );

  const currentProfile = profiles[activeIndex] || profiles[0] || {};

  // Memoize Interpolations
  const xIconStyles = useMemo(
    () => ({
      opacity: scrollY.interpolate({
        inputRange: [-100, -50, 0],
        outputRange: [1, 0.5, 0],
        extrapolate: "clamp",
      }),
      transform: [
        {
          scale: scrollY.interpolate({
            inputRange: [-100, 0],
            outputRange: [1, 0.5],
            extrapolate: "clamp",
          }),
        },
      ],
    }),
    [scrollY],
  );

  const renderItem = useCallback(
    ({ item }: { item: any }) => <ProfileItem item={item} />,
    [],
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: SCREEN_HEIGHT,
      offset: SCREEN_HEIGHT * index,
      index,
    }),
    [],
  );

  if (isLoading && !refreshing) {
    return (
      <View style={[styles.mainContainer, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <>
      <MainLayout
        scrollEnabled={false}
        containerStyle={styles.mainContainer}
        contentContainerStyle={styles.contentContainer}
      >
        {isFetching && !refreshing && (
          <View style={styles.loaderOverlay}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        )}

        <Animated.View style={[styles.pullDownIndicator, xIconStyles]}>
          <Ionicons name="close" size={100} color="rgba(255, 255, 255, 0.6)" />
        </Animated.View>

        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.iconButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <FilterIcon />
          </TouchableOpacity>
        </View>

        <Animated.FlatList
          data={profiles}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          onRefresh={onRefresh}
          refreshing={refreshing}
          snapToInterval={SCREEN_HEIGHT}
          snapToAlignment="start"
          decelerationRate="fast"
          onScroll={onScroll}
          scrollEventThrottle={16}
          getItemLayout={getItemLayout}
          initialNumToRender={2}
          maxToRenderPerBatch={2}
          windowSize={3}
          removeClippedSubviews={true}
        />

        <View style={styles.fixedOverlay} pointerEvents="none">
          <LinearGradient
            colors={["transparent", "rgba(2, 14, 39, 0.7)", "#020E27"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 0.9 }}
          />
          <View style={styles.infoContainer}>
            <View style={styles.nameRow}>
              <Text style={styles.nameText}>{currentProfile.name}</Text>
              <Text style={styles.ageText}> {currentProfile.age}</Text>
            </View>
            <Text style={styles.locationText}>{currentProfile.location}</Text>
          </View>
        </View>
      </MainLayout>

      <LuneModal
        isVisible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        title="Filter Options"
      >
        <View style={{ gap: Spacing.xl }}>
          <RangeSlider
            label="Preferred age range"
            min={18}
            max={60}
            values={[formData.minAge, formData.maxAge]}
            onValuesChange={([minAge, maxAge]) =>
              setFormData((prev) => ({ ...prev, minAge, maxAge }))
            }
            minDistance={5}
            barColor={theme.glass}
          />
          <RangeSlider
            label="My search radius"
            min={5}
            max={60}
            values={[5, formData.maxKm]}
            onValuesChange={([minKm, maxKm]) =>
              setFormData((prev) => ({ ...prev, maxKm }))
            }
            minDistance={5}
            barColor={theme.glass}
            unit="km"
            minUnit="km"
          />
        </View>
      </LuneModal>
    </>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "#000",
  },
  contentContainer: {
    paddingHorizontal: 0,
    paddingBottom: 0,
    flex: 1,
  },
  profilePage: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  pullDownIndicator: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 5,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  header: {
    position: "absolute",
    top: Spacing.xl,
    right: Spacing.lg,
    zIndex: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  fixedOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
  },
  infoContainer: {
    paddingHorizontal: Spacing.lg,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: Spacing.xxl + 10,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  nameText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: Typography.fontFamily.bold,
  },
  ageText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: Typography.fontFamily.regular,
  },
  locationText: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 12,
    fontFamily: Typography.fontFamily.medium,
    marginLeft: 2,
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  sliderLabel: {
    fontSize: 18,
    fontFamily: Typography.fontFamily.medium,
    flex: 1,
  },
  valueBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.md,
    minWidth: 100,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  badgeText: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.semibold,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
});

export default TideScreen;
