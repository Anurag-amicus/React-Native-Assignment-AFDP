import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from "@/theme/colors";

interface FormFieldProps extends Omit<TextInputProps, "style"> {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  required?: boolean;
}

export function FormField({
  label,
  value,
  onChangeText,
  error,
  required = true,
  ...inputProps
}: FormFieldProps) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.requiredMark}> *</Text>}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor={colors.subtle}
        style={[styles.input, error ? styles.inputError : undefined]}
        accessibilityLabel={label}
        {...inputProps}
      />

      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={13} color="#ef4444" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12.5,
    fontWeight: "700",
    color: colors.charcoal,
    marginBottom: 6,
  },
  requiredMark: {
    color: colors.orange,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: colors.borderInput,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: colors.charcoal,
  },
  inputError: {
    borderColor: "#ef4444",
    backgroundColor: "#fef2f2",
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 5,
  },
  errorText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: "#ef4444",
  },
});

