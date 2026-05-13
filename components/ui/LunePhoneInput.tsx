import { COUNTRIES } from "@/constants/countries";
import { Country, LunePhoneInputProps } from "@/types";
import React, { useState } from "react";

import { CountryPickerModal } from "./CountryPickerModal";
import { LuneInput } from "./LuneInput";

export const LunePhoneInput = ({
  value,
  onChangeText,
  error,
  touched,
  onCountryChange,
}: LunePhoneInputProps) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    onCountryChange?.(country);
  };

  return (
    <>
      <LuneInput
        placeholder="Number"
        countryCode={selectedCountry.dial_code}
        onCountryCodePress={() => setModalVisible(true)}
        keyboardType="number-pad"
        maxLength={selectedCountry.max_digits}
        value={value}
        onChangeText={(text) => onChangeText(text.replace(/[^0-9]/g, ""))}
        error={error}
        touched={touched}
      />
      <CountryPickerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={handleCountrySelect}
      />
    </>
  );
};
