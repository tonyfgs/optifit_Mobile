import { IdentityServiceRef } from "@/services/service.ref";
import { router } from "expo-router";
import React from "react";
import { View, ViewProps } from "react-native";
import { v4 } from "react-native-uuid/dist/v4";
import { isEmail } from "validator";
import {
  EMPTY_FIELD,
  INVALID_EMAIL,
  INVALID_PASSWORD,
  NOT_MATCHING_PASSWORD,
} from "../Errors";
import Button from "../ui/Button";
import FormError from "./FormError";
import TextInput from "./FormInput";
import PasswordTextInput from "./SecretTextInput";

export default React.forwardRef<any, ViewProps>(
  ({ ...props }, ref): React.ReactElement => {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");
    const [error, setError] = React.useState("");
    const [isFormValid, setIsFormValid] = React.useState(true);

    const passwordRegex =
      /^(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};':"\\|,.<>/?]).{6,}$/;

    const service = IdentityServiceRef;

    const validateForm = () => {
      setError("");
      setIsFormValid(true);
    };

    const invalidateForm = (error: string) => {
      setError(error);
      setIsFormValid(false);
    };

    const validateInputs = (): string | null => {
      if (!email || !password || !confirmPassword) {
        return EMPTY_FIELD;
      }
      if (!isEmail(email)) {
        return INVALID_EMAIL;
      }
      if (!passwordRegex.test(password)) {
        return INVALID_PASSWORD;
      }
      if (password !== confirmPassword) {
        return NOT_MATCHING_PASSWORD;
      }
      return null;
    };

    const onSubmit = async () => {
      const validationError = validateInputs();
      if (validationError) {
        invalidateForm(validationError);
        return;
      }
      validateForm();
      try {
        await service.register({
          username: v4(),
          surname: v4(),
          email: email,
          password: password,
        });
        router.replace("/(auth)/log-in");
      } catch (error) {
        console.error(error);
      }
    };

    return (
      <View className="gap-4" {...ref} {...props}>
        <View className="gap-4">
          <TextInput
            beforeIcon="mail"
            placeholder="Test@Optifit.com"
            onChangeText={setEmail}
            value={email}
            label={"Adresse mail"}
          />
          <PasswordTextInput
            onChangeText={setPassword}
            value={password}
            label={"Mot de passe"}
          />
          <PasswordTextInput
            onChangeText={setConfirmPassword}
            value={confirmPassword}
            label={"Confirmation du mot de passe"}
          />
        </View>
        <FormError isVisible={!isFormValid}>{error}</FormError>
        <Button onPress={onSubmit} afterIcon="arrowright">
          S'inscrire
        </Button>
      </View>
    );
  }
);
