import { Image } from "expo-image";
import { Text, View, StyleSheet, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@react-native-vector-icons/ionicons'
import { useState } from "react";

export default function Index() {
  const [isShown, setIsShown] = useState(false);
  const [focusedField, setFocusedField] = useState<"email" | "password" | null>(
    null
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* logo + header */}
      <View style={styles.header}>
        <Image
          source={require("@/assets/images/green-four-petal-icon.svg")}
          style={styles.logo}
        />
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>
          Let's experience the joy of telecare AI.
        </Text>
      </View>

      {/* Inputs + sign-in btn */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.form}>
        <View>
          <Text style={styles.label}>Email Address</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "email" && styles.inputWrapperFocused,
            ]}
          >
            <Ionicons name="mail-outline" size={20} color="#1F2421" />
            <TextInput
              style={styles.input}
              placeholder="Enter your email..."
              placeholderTextColor="#8A8F8C"
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>

        <View>
          <Text style={styles.label}>Password</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "password" && styles.inputWrapperFocused,
            ]}
          >
            <Ionicons name="lock-closed-outline" size={20} color="#1F2421" />
            <TextInput
              style={styles.input}
              placeholder="Enter your password..."
              placeholderTextColor="#8A8F8C"
              secureTextEntry={!isShown}
              maxLength={20}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
            />
            <Pressable onPress={() => setIsShown(!isShown)}>
              <Ionicons
                name={isShown ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#8A8F8C"
              />
            </Pressable>
          </View>
        </View>

        <Pressable style={styles.signInBtn} onPress={() => alert("Logged In")}>
          <Text style={styles.signInBtnText}>Sign In</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </Pressable>
      </KeyboardAvoidingView>

      {/* Icons + no acc */}
      <View style={styles.footer}>
        <View style={styles.socialRow}>
          <Pressable style={styles.socialBtn}>
            <Ionicons name="logo-facebook" size={24} color="#1F2421" />
          </Pressable>
          <Pressable style={styles.socialBtn}>
            <Ionicons name="logo-google" size={24} color="#1F2421" />
          </Pressable>
          <Pressable style={styles.socialBtn}>
            <Ionicons name="logo-instagram" size={24} color="#1F2421" />
          </Pressable>
        </View>

        <View style={styles.footerLinks}>
          <Text style={styles.footerText}>
            Don't have an account?{" "}
            <Text style={styles.linkText}>Sign Up.</Text>
          </Text>
          <Text style={styles.linkText}>Forgot your password?</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    justifyContent: "space-around",
  },
  header: {
    alignItems: "center",
    marginTop: 24,
  },
  logo: {
    width: 50,
    height: 50,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2421",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#666666",
    textAlign: "center",
  },
  form: {
    gap: 20,
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2421",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 52,
    paddingHorizontal: 16,
    borderRadius: 26,
    backgroundColor: "#F5F7F5",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  inputWrapperFocused: {
    backgroundColor: "#FFFFFF",
    borderColor: "#8AC926",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1F2421",
    borderWidth: 0,
  },
  signInBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#8AC926",
    marginTop: 8,
  },
  signInBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    width: "100%",
    alignItems: "center",
    padding: 16,
    gap: 24,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  socialBtn: {
    width: 56,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D8DDD9",
    alignItems: "center",
    justifyContent: "center",
  },
  footerLinks: {
    alignItems: "center",
    gap: 8,
  },
  footerText: {
    fontSize: 14,
    color: "#1F2421",
  },
  linkText: {
    fontSize: 14,
    color: "#8AC926",
    textDecorationLine: "underline",
  },
});

