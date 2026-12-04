import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { colors } from "@/theme/colors";

export interface ProfileAvatarPickerProps {
  imageUri?: string;
  initials: string;
  onChangeAvatar: (uri: string | undefined) => void;
}

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.8,
};

async function ensurePermission(
  currentStatus: ImagePicker.PermissionResponse | null,
  requestPermission: () => Promise<ImagePicker.PermissionResponse>,
  permissionLabel: string
): Promise<boolean> {
  if (currentStatus?.granted) {
    return true;
  }

  const response = await requestPermission();
  if (response.granted) {
    return true;
  }

  if (!response.canAskAgain) {
    Alert.alert(
      "Permission Required",
      `${permissionLabel} access was permanently denied. Please enable it in App Settings to continue.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Open Settings", onPress: () => Linking.openSettings() },
      ]
    );
  } else {
    Alert.alert(
      "Permission Denied",
      `${permissionLabel} permission is needed to update your profile photo.`
    );
  }

  return false;
}

export function ProfileAvatarPicker({
  imageUri,
  initials,
  onChangeAvatar,
}: ProfileAvatarPickerProps) {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);
  const [isPicking, setIsPicking] = useState(false);

  const [cameraPermission, requestCameraPermission] =
    ImagePicker.useCameraPermissions();
  const [libraryPermission, requestLibraryPermission] =
    ImagePicker.useMediaLibraryPermissions();

  const handlePickImage = async (source: "camera" | "library") => {
    if (isPicking) return;
    setIsPicking(true);

    try {
      const hasPermission =
        source === "camera"
          ? await ensurePermission(
              cameraPermission,
              requestCameraPermission,
              "Camera"
            )
          : await ensurePermission(
              libraryPermission,
              requestLibraryPermission,
              "Photo library"
            );

      if (!hasPermission) {
        return;
      }

      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(PICKER_OPTIONS)
          : await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);

      if (!result.canceled && result.assets.length > 0) {
        onChangeAvatar(result.assets[0].uri);
        setModalVisible(false);
      }
    } catch {
      Alert.alert(
        "Unable to Open Picker",
        source === "camera"
          ? "Could not launch the camera on this device."
          : "Could not open the photo gallery."
      );
    } finally {
      setIsPicking(false);
    }
  };

  const handleRemovePhoto = () => {
    onChangeAvatar(undefined);
    setModalVisible(false);
  };

  return (
    <>
      <Pressable
        onPress={() => setModalVisible(true)}
        style={({ pressed }) => [
          styles.avatarTrigger,
          pressed && styles.avatarTriggerPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Change profile photo"
      >
        <View style={styles.avatarCircle}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.avatarImage}
              contentFit="cover"
              transition={200}
            />
          ) : (
            <Text style={styles.avatarInitials}>{initials}</Text>
          )}
        </View>

        <View style={styles.cameraBadge}>
          <Ionicons name="camera" size={11} color={colors.white} />
        </View>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.backdrop} />
          </TouchableWithoutFeedback>

          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, 16) },
            ]}
          >
            <View style={styles.handleContainer}>
              <View style={styles.handleBar} />
            </View>

            <View style={styles.header}>
              <Text style={styles.sheetTitle}>Profile Photo</Text>
              <Pressable
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Close photo picker"
              >
                <Ionicons name="close" size={22} color={colors.charcoal} />
              </Pressable>
            </View>

            <View style={styles.previewSection}>
              <View style={styles.previewCircle}>
                {imageUri ? (
                  <Image
                    source={{ uri: imageUri }}
                    style={styles.avatarImage}
                    contentFit="cover"
                    transition={200}
                  />
                ) : (
                  <Text style={styles.previewInitials}>{initials}</Text>
                )}
              </View>
              <Text style={styles.previewCaption}>
                {imageUri
                  ? "Current profile photo preview"
                  : "No profile photo selected"}
              </Text>
            </View>

            <View style={styles.actionsList}>
              <Pressable
                onPress={() => handlePickImage("camera")}
                disabled={isPicking}
                style={({ pressed }) => [
                  styles.actionRow,
                  pressed && styles.actionRowPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Take photo with camera"
              >
                <View style={styles.actionIconCircle}>
                  <Ionicons
                    name="camera-outline"
                    size={20}
                    color={colors.orange}
                  />
                </View>
                <View style={styles.actionTextGroup}>
                  <Text style={styles.actionTitle}>Take Photo</Text>
                  <Text style={styles.actionSubtitle}>
                    Capture a new picture using your camera
                  </Text>
                </View>
                {isPicking ? (
                  <ActivityIndicator size="small" color={colors.orange} />
                ) : (
                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color={colors.muted}
                  />
                )}
              </Pressable>

              <Pressable
                onPress={() => handlePickImage("library")}
                disabled={isPicking}
                style={({ pressed }) => [
                  styles.actionRow,
                  pressed && styles.actionRowPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Choose photo from gallery"
              >
                <View style={styles.actionIconCircle}>
                  <Ionicons
                    name="images-outline"
                    size={20}
                    color={colors.orange}
                  />
                </View>
                <View style={styles.actionTextGroup}>
                  <Text style={styles.actionTitle}>Choose from Gallery</Text>
                  <Text style={styles.actionSubtitle}>
                    Select an existing photo from your device
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={colors.muted}
                />
              </Pressable>

              {imageUri ? (
                <Pressable
                  onPress={handleRemovePhoto}
                  disabled={isPicking}
                  style={({ pressed }) => [
                    styles.actionRow,
                    styles.removeRow,
                    pressed && styles.actionRowPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Remove profile photo"
                >
                  <View style={[styles.actionIconCircle, styles.removeIconCircle]}>
                    <Ionicons
                      name="trash-outline"
                      size={20}
                      color="#ef4444"
                    />
                  </View>
                  <View style={styles.actionTextGroup}>
                    <Text style={styles.removeTitle}>Remove Photo</Text>
                    <Text style={styles.actionSubtitle}>
                      Revert to initials avatar
                    </Text>
                  </View>
                </Pressable>
              ) : null}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  avatarTrigger: {
    position: "relative",
    marginRight: 14,
  },
  avatarTriggerPressed: {
    opacity: 0.85,
  },
  avatarCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.orange,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    elevation: 2,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarInitials: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.white,
    letterSpacing: 0.5,
  },
  cameraBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.charcoal,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  backdrop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  handleContainer: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 6,
  },
  handleBar: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderDark,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.charcoal,
  },
  closeButton: {
    padding: 4,
  },
  previewSection: {
    alignItems: "center",
    paddingVertical: 18,
  },
  previewCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.orange,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 3,
    borderColor: colors.orangeLight,
    marginBottom: 8,
  },
  previewInitials: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.white,
  },
  previewCaption: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: "500",
  },
  actionsList: {
    gap: 10,
    paddingBottom: 8,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    padding: 12,
  },
  actionRowPressed: {
    backgroundColor: "#f1f5f9",
  },
  actionIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.orangeLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  actionTextGroup: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.charcoal,
  },
  actionSubtitle: {
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 1,
  },
  removeRow: {
    backgroundColor: "#fef2f2",
    borderColor: "#fecaca",
  },
  removeIconCircle: {
    backgroundColor: "#fee2e2",
  },
  removeTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ef4444",
  },
});

