import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import React, { useCallback, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneDayPicker } from "@/components/ui/LuneDayPicker";
import { LuneGradientIcon } from "@/components/ui/LuneGradientIcon";
import { LuneModal } from "@/components/ui/LuneModal";
import { ROUTES } from "@/constants/routes";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";
import { Ionicons } from "@expo/vector-icons";

interface UnavailabilitySlot {
  id: string;
  start: string;
  end: string;
  days: string[];
}

const DAYS = [
  { label: "M", value: "Monday" },
  { label: "T", value: "Tuesday" },
  { label: "W", value: "Wednesday" },
  { label: "T", value: "Thursday" },
  { label: "F", value: "Friday" },
  { label: "S", value: "Saturday" },
  { label: "S", value: "Sunday" },
];

export default function UnavailabilityScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const { registrationData } = useSelector((state: RootState) => state.auth);

  const [slots, setSlots] = useState<UnavailabilitySlot[]>(
    registrationData.unavailable?.slots || [],
  );

  const [modalVisible, setModalVisible] = useState(false);

  const [tempSlot, setTempSlot] = useState({
    start: new Date(new Date().setHours(0, 0, 0, 0)),
    end: new Date(new Date().setHours(0, 0, 0, 0)),
    days: ["Monday", "Wednesday", "Thursday", "Friday"],
  });

  const [pickerMode, setPickerMode] = useState<"start" | "end" | null>(null);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const handleSkip = useCallback(() => {
    push({ route: ROUTES.PROFILE_VIDEO_INTRO, dir: "right" });
  }, [push]);

  const onTimeChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === "dismissed") {
      setPickerMode(null);
      return;
    }

    if (selectedDate && pickerMode) {
      setTempSlot((prev) => ({
        ...prev,
        [pickerMode]: selectedDate,
      }));
      if (Platform.OS === "android") {
        setPickerMode(null);
      }
    }
  };

  const handleContinue = useCallback(() => {
    dispatch(
      setRegistrationData({
        unavailable: slots,
      }),
    );
    push({ route: ROUTES.PROFILE_VIDEO_INTRO, dir: "right" });
  }, [push, dispatch, slots]);

  const handleAddNew = useCallback(() => {
    setTempSlot({
      start: new Date(new Date().setHours(0, 0, 0, 0)),
      end: new Date(new Date().setHours(0, 0, 0, 0)),
      days: [],
    });
    setModalVisible(true);
  }, []);

  const toggleDay = (day: string) => {
    setTempSlot((prev) => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter((d) => d !== day)
        : [...prev.days, day],
    }));
  };

  const saveSlot = () => {
    if (tempSlot.days.length > 0) {
      const formattedSlot = {
        ...tempSlot,
        id: Date.now().toString(),
        start: formatTime(tempSlot.start),
        end: formatTime(tempSlot.end),
      };
      setSlots((prev) => [...prev, formattedSlot]);
      setModalVisible(false);
    }
  };

  const removeSlot = (id: string) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <>
      <AuthLayout
        onBack={() => push({ route: ROUTES.CONTACT_PREFERENCES, dir: "left" })}
      >
        <View style={styles.container}>
          <Text style={[styles.title, { color: theme.text }]}>
            When are you unavailable?
          </Text>
          <Text style={[styles.subtitle, { color: theme.muted }]}>
            We will make sure you cant be scheduled during this time.
          </Text>

          <ScrollView
            style={styles.scrollContent}
            contentContainerStyle={styles.scrollInner}
          >
            {slots.map((slot) => (
              <View
                key={slot.id}
                style={[styles.slotCard, { backgroundColor: theme.inputBg }]}
              >
                <View style={styles.slotDetails}>
                  <Text style={[styles.slotTime, { color: theme.text }]}>
                    {typeof slot.start === "string"
                      ? slot.start
                      : formatTime(slot.start as any)}{" "}
                    to{" "}
                    {typeof slot.end === "string"
                      ? slot.end
                      : formatTime(slot.end as any)}
                  </Text>
                  <Text style={[styles.slotDays, { color: theme.muted }]}>
                    {slot.days.join(", ")}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => removeSlot(slot.id)}>
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color={theme.secondary}
                  />
                </TouchableOpacity>
              </View>
            ))}

            <LuneButton
              title="Add new"
              onPress={handleAddNew}
              variant="outline-filled"
              icon={<LuneGradientIcon name="add" size={30} />}
              height={60}
            />
          </ScrollView>

          {!modalVisible && (
            <View style={styles.footer}>
              {slots.length > 0 ? (
                <LuneButton
                  title="Continue"
                  onPress={handleContinue}
                  variant="gradient"
                  textColor="#fff"
                />
              ) : (
                <TouchableOpacity
                  onPress={handleSkip}
                  activeOpacity={0.7}
                  style={styles.skipButton}
                >
                  <Text style={[styles.skipText, { color: theme.text }]}>
                    Skip for now
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </AuthLayout>
      <LuneModal
        isVisible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Set my schedule"
        subtitle="We will make sure you cant be scheduled during this time."
        footer={
          <View style={styles.modalActions}>
            <View style={{ width: 120 }}>
              <LuneButton
                title="Cancel"
                onPress={() => setModalVisible(false)}
                variant="outline"
              />
            </View>
            <View style={{ width: 180 }}>
              <LuneButton
                title="Save changes"
                onPress={saveSlot}
                variant="gradient"
              />
            </View>
          </View>
        }
      >
        <View style={styles.timeInputsRow}>
          <TouchableOpacity
            style={[styles.timePicker, { backgroundColor: "#14213C" }]}
            onPress={() => setPickerMode("start")}
          >
            <Text style={styles.timeLabel}>Start</Text>
            <Text style={[styles.timeValue, { color: theme.text }]}>
              {formatTime(tempSlot.start)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.timePicker, { backgroundColor: "#14213C" }]}
            onPress={() => setPickerMode("end")}
          >
            <Text style={styles.timeLabel}>End</Text>
            <Text style={[styles.timeValue, { color: theme.text }]}>
              {formatTime(tempSlot.end)}
            </Text>
          </TouchableOpacity>
        </View>

        {pickerMode && (
          <DateTimePicker
            value={tempSlot[pickerMode]}
            mode="time"
            is24Hour={true}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onTimeChange}
          />
        )}

        <LuneDayPicker
          days={DAYS}
          selectedDays={tempSlot.days}
          onToggleDay={toggleDay}
        />
      </LuneModal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    textAlign: "center",
    paddingHorizontal: Spacing.xl,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  scrollContent: {
    flex: 1,
  },
  scrollInner: {
    width: "100%",
  },
  slotCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  slotDetails: {
    flex: 1,
  },
  slotTime: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.semibold,
    marginBottom: 4,
  },
  slotDays: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  skipButton: {
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  skipText: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: Typography.fontFamily.regular,
    lineHeight: 20,
    marginBottom: 25,
  },
  timeInputsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: 25,
  },
  timePicker: {
    flex: 1,
    height: 60,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#757575",
  },
  timeLabel: {
    fontSize: 12,
    color: "#FFFFFF",
    fontFamily: Typography.fontFamily.regular,
    marginBottom: 2,
  },
  timeValue: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.semibold,
  },
  modalActions: {
    flexDirection: "row",
    gap: Spacing.md,
    paddingTop: Spacing.xl,
    justifyContent: "flex-end",
  },
  modalButton: {
    flex: 1,
    height: 52,
    borderRadius: Radius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  saveButton: {
    flex: 1,
    height: 52,
    borderRadius: Radius.full,
    overflow: "hidden",
  },
  modalButtonGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalButtonText: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.bold,
  },
});
