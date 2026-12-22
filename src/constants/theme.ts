/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#000000",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    textSecondary: "#60646C",
  },
  dark: {
    text: "#ffffff",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    textSecondary: "#B0B4BA",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/**
 * Design tokens do aplicativo.
 * Cores organizadas por finalidade para manter a identidade visual consistente.
 */

export const theme = {
  colors: {
    brand: {
      primary: "#7060EB",
      mathematics: "#7767EF",
      light: "#7868EC",
      dark: "#5F50D9",
      gradientStart: "#7365EB",
      gradientEnd: "#5D4ED8",
      deep: "#5748CD",
      highlight: "#6554DC",
      navigation: "#6E5CE5",
      link: "#6B5BE2",
      focus: "#8575ED",
      soft: "#8C7DF1",
    },

    subjects: {
      mathematics: { main: "#7767EF", background: "#EEEAFD" },
      history: { main: "#F08358", background: "#FFF0E9" },
      biology: { main: "#39A984", background: "#E7F7F0" },
      portuguese: { main: "#E75F86", background: "#FCE9EF" },
      blue: { main: "#4D89CF", background: "#E9F2FC" },
    },

    background: {
      app: "#EEEEF3",
      primary: "#FBFBFD",
      authentication: "#F7F6FC",
      authenticationLilac: "#F3F0FF",
      white: "#FFFFFF",
      surface: "#F8F8FA",
      surfaceSecondary: "#F5F4F7",
      form: "#F2F1F5",
      neutral: "#F0EFF3",
      avatar: "#E6DDFF",
      avatarLilac: "#EEE9FF",
      lilacStrong: "#DDD4FF",
    },

    text: {
      primary: "#202033",
      strong: "#2E2C39",
      secondaryDark: "#3B3947",
      menu: "#3E3B49",
      auxiliary: "#555260",
      auxiliaryAlternative: "#55515E",
      gray: "#827E90",
      secondary: "#898795",
      soft: "#92909B",
      placeholder: "#B2AFBA",
      disabled: "#AAA8B2",
      verySoft: "#C3C0C9",
    },

    border: {
      primary: "#ECEBF1",
      secondary: "#ECEBF0",
      light: "#EDEDF2",
      form: "#E2E0E8",
      alternative: "#E1DFE7",
      divider: "#EFEDF2",
      navigationDivider: "#E9E8ED",
      dashed: "#DCD9E4",
    },

    semantic: {
      success: {
        primary: "#39A984",
        main: "#2FA079",
        confirmed: "#2E9871",
        auxiliary: "#36A37E",
        light: "#8FF0C2",
        highlight: "#AEF1CF",
        background: "#E6F5EF",
        backgroundLight: "#E5F6EF",
        backgroundAlternative: "#DFF3EB",
        border: "#BDE3D4",
      },

      warning: {
        primary: "#F08358",
        main: "#DF754C",
        auxiliary: "#E4784C",
        dark: "#C26342",
        text: "#C97A5C",
        background: "#FFF0E9",
        alertBackground: "#FFF8F4",
        iconBackground: "#FFE9DF",
        border: "#F2DED5",
      },

      danger: {
        error: "#C94E59",
        delete: "#D05D64",
        logout: "#BD4F58",
        notification: "#F16B73",
        background: "#FDECEF",
        pinkBackground: "#FCE9EF",
      },

      info: {
        blue: "#4D89CF",
        background: "#E9F2FC",
      },
    },

    overlay: {
      purple: "rgba(112, 96, 235, 0.12)",
      white: "rgba(255, 255, 255, 0.8)",
      darkPurple: "rgba(42, 39, 74, 0.16)",
      dark: "rgba(27, 24, 43, 0.24)",
    },
  },

  gradients: {
    brand: ["#7365EB", "#5D4ED8"],
  },

  shadows: {
    soft: "0 2px 8px rgba(42, 39, 74, 0.08)",
    medium: "0 4px 16px rgba(42, 39, 74, 0.12)",
    strong: "0 8px 24px rgba(27, 24, 43, 0.16)",
    brand: "0 4px 14px rgba(112, 96, 235, 0.20)",
  },
} as const;

export type Theme = typeof theme;
export type ThemeColors = typeof theme.colors;

export default theme;
