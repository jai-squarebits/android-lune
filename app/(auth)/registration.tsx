import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import React, { useCallback, useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LuneButton } from "@/components/ui/LuneButton";
import { LuneCheckbox } from "@/components/ui/LuneCheckbox";
import { LuneDropdown } from "@/components/ui/LuneDropdown";
import { LuneInput } from "@/components/ui/LuneInput";
import { LunePhoneInput } from "@/components/ui/LunePhoneInput";
import { ROUTES } from "@/constants/routes";
import { Radius } from "@/constants/theme";
import { useAppRouting } from "@/hooks/use-custom-navigate";
import { RootState } from "@/store";
import { setRegistrationData } from "@/store/slices/authSlice";
import { RegistrationFormData, SelectionModalProps } from "@/types";
import { DateTimePickerEvent } from "@react-native-community/datetimepicker";

const PRONOUNS = [
  "He/Him",
  "She/Her",
  "They/Them",
  "Ze/Zir",
  "Prefer not to say",
  "Other",
];

function SelectionModal<T>({
  visible,
  onClose,
  title,
  data,
  renderItem,
  keyExtractor,
}: SelectionModalProps<T>) {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={[styles.modalContent, { backgroundColor: theme.inputBg }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              {title}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={theme.text} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={data}
            keyExtractor={keyExtractor}
            renderItem={({ item }) => renderItem(item)}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

export default function RegistrationScreen() {
  const colorScheme = useColorScheme() ?? "dark";
  const theme = Colors[colorScheme];
  const { push } = useAppRouting();
  const dispatch = useDispatch();
  const { registrationData } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState<RegistrationFormData>({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    countryCode: "+61",
    pronouns: "",
    showPronouns: false,
    dob: "",
    displayAge: true,
  });

  const [modals, setModals] = useState({
    pronoun: false,
    date: false,
  });

  const [date, setDate] = useState(new Date(2000, 0, 1));

  React.useEffect(() => {
    if (registrationData.profileDetails) {
      setFormData((prev) => ({ ...prev, ...registrationData.profileDetails }));
    }

    if (registrationData.mobile) {
      setFormData((prev) => ({ ...prev, phone: registrationData.mobile }));
    }
  }, []);

  const updateForm = useCallback(
    (key: keyof RegistrationFormData, value: string | boolean) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
      if (key === "phone") {
        dispatch(setRegistrationData({ phone: value as string }));
      } else {
        dispatch(
          setRegistrationData({
            profileDetails: {
              ...registrationData.profileDetails,
              [key]: value,
            },
          }),
        );
      }
    },
    [dispatch, registrationData.profileDetails],
  );

  const toggleModal = useCallback(
    (key: keyof typeof modals, value: boolean) => {
      setModals((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const onDateChange = useCallback(
    (event: DateTimePickerEvent, selectedDate?: Date) => {
      if (event.type === "dismissed") {
        toggleModal("date", false);
        return;
      }

      const currentDate = selectedDate || date;
      if (Platform.OS === "ios") {
        setDate(currentDate);
      } else {
        toggleModal("date", false);
        setDate(currentDate);
      }

      const formattedDate = currentDate.toLocaleDateString("en-GB");
      updateForm("dob", formattedDate);
    },
    [date, toggleModal, updateForm],
  );

  const showAndroidPicker = useCallback(() => {
    DateTimePickerAndroid.open({
      value: date,
      onChange: onDateChange,
      mode: "date",
      display: "default",
      maximumDate: new Date(),
    });
  }, [date, onDateChange]);

  const handleContinue = useCallback(() => {
    dispatch(setRegistrationData({ profileDetails: formData }));
    push({ route: ROUTES.IDENTITY, dir: "right" });
  }, [push, formData, dispatch]);

  const handleBack = useCallback(() => {
    push({ route: ROUTES.VERIFY_SUCCESS, dir: "left" });
  }, [push]);

  return (
    <AuthLayout
      onBack={handleBack}
      footer={
        <LuneButton
          title="Continue"
          onPress={handleContinue}
          style={styles.continueButton}
          variant="gradient"
        />
      }
    >
      <Text style={[styles.title, { color: theme.text }]}>
        Tell us about you!
      </Text>

      <View style={styles.formContainer}>
        <View style={styles.row}>
          <View style={styles.flex1}>
            <LuneInput
              placeholder="First name"
              value={formData.firstName}
              onChangeText={(text) => updateForm("firstName", text)}
            />
          </View>
          <View style={styles.flex1}>
            <LuneInput
              placeholder="Last name"
              value={formData.lastName}
              onChangeText={(text) => updateForm("lastName", text)}
            />
          </View>
        </View>

        <LuneInput
          placeholder="Email"
          value={formData.email}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={(text) => updateForm("email", text)}
        />

        <LunePhoneInput
          value={formData.mobile}
          onChangeText={(text) => updateForm("phone", text)}
          onCountryChange={(country) =>
            updateForm("countryCode", country.dial_code)
          }
        />

        <LuneInput
          placeholder="Location"
          value={
            registrationData?.relationship?.locationName || "Dublin, Ireland"
          }
          editable={false}
          rightIcon="location-outline"
        />

        <LuneDropdown
          placeholder="Pronouns"
          value={formData.pronouns}
          onPress={() => toggleModal("pronoun", true)}
        />

        <LuneCheckbox
          label="Show pronouns on profile"
          checked={formData.showPronouns}
          onChange={(val) => updateForm("showPronouns", val)}
          style={styles.checkboxMargin}
        />

        <LuneInput
          placeholder="Date of birth"
          value={formData.dob}
          rightIcon="calendar-outline"
          editable={false}
          onPress={() => {
            if (Platform.OS === "android") {
              showAndroidPicker();
            } else {
              toggleModal("date", true);
            }
          }}
        />

        {Platform.OS === "ios" && modals.date && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onDateChange}
            maximumDate={new Date()}
            themeVariant="dark"
            accentColor="#FF6670"
          />
        )}

        <LuneCheckbox
          label="Display age on profile"
          checked={formData.displayAge}
          onChange={(val) => updateForm("displayAge", val)}
          style={styles.checkboxMargin}
        />
      </View>

      <SelectionModal
        visible={modals.pronoun}
        title="Select Pronouns"
        onClose={() => toggleModal("pronoun", false)}
        data={PRONOUNS}
        keyExtractor={(item) => item}
        renderItem={(item) => (
          <TouchableOpacity
            style={[styles.itemRow, { borderBottomColor: theme.border }]}
            onPress={() => {
              updateForm("pronouns", item);
              toggleModal("pronoun", false);
            }}
          >
            <Text style={[styles.itemName, { color: theme.text }]}>{item}</Text>
            {formData.pronouns === item && (
              <Ionicons name="checkmark" size={20} color={theme.secondary} />
            )}
          </TouchableOpacity>
        )}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontFamily: Typography.fontFamily.bold,
    textAlign: "center",
    marginTop: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  formContainer: {
    width: "100%",
    gap: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    gap: Spacing.sm,
    width: "100%",
  },
  checkboxMargin: {
    marginBottom: Spacing.md,
  },
  continueButton: {
    width: "100%",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    maxHeight: "60%",
    paddingBottom: Spacing.xxl,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: Typography.fontFamily.bold,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  itemName: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.medium,
  },
  itemValue: {
    fontSize: 16,
    fontFamily: Typography.fontFamily.regular,
  },
});
