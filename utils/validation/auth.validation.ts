import { LoginFormValues } from "@/types";
import * as Yup from "yup";

// ─── Login ────────────────────────────────────────────────────────────────────

export const LoginSchema = Yup.object().shape({
  phone: Yup.string()
    .min(10, "Phone number is too short")
    .required("Phone number is required"),
});

export const LOGIN_INITIAL_VALUES: LoginFormValues = {
  phone: "",
  password: "",
  countryCode: "+61",
};
