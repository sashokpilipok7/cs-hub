"use client";

import type { ReactNode } from "react";
import {
  Alert,
  Autocomplete,
  Button,
  createTheme,
  Input,
  InputWrapper,
  MantineProvider,
  Select,
} from "@mantine/core";

// Imported per component: the full styles.css also restyles <body>, which would
// leak to public pages. Add a line here when using a new Mantine component.
import "@mantine/core/styles/default-css-variables.css";
import "@mantine/core/styles/global.css";
import "@mantine/core/styles/ScrollArea.css";
import "@mantine/core/styles/UnstyledButton.css";
import "@mantine/core/styles/VisuallyHidden.css";
import "@mantine/core/styles/Paper.css";
import "@mantine/core/styles/Popover.css";
import "@mantine/core/styles/CloseButton.css";
import "@mantine/core/styles/Loader.css";
import "@mantine/core/styles/Input.css";
import "@mantine/core/styles/Combobox.css";
import "@mantine/core/styles/ActionIcon.css";
import "@mantine/core/styles/Button.css";
import "@mantine/core/styles/PasswordInput.css";
import "@mantine/core/styles/Alert.css";
import "@mantine/core/styles/SimpleGrid.css";
import "@mantine/core/styles/Stack.css";
import "@mantine/core/styles/Text.css";
import "@mantine/core/styles/Title.css";
import "@mantine/core/styles/Group.css";
import "@mantine/core/styles/Badge.css";
import "@mantine/core/styles/Table.css";
import "@mantine/core/styles/Overlay.css";
import "@mantine/core/styles/LoadingOverlay.css";

import styles from "./style.module.css";

const theme = createTheme({
  components: {
    Input: Input.extend({ classNames: { input: styles.input } }),
    InputWrapper: InputWrapper.extend({
      classNames: { label: styles.label, error: styles.error },
    }),
    Select: Select.extend({ classNames: { dropdown: styles.dropdown } }),
    Autocomplete: Autocomplete.extend({
      classNames: { dropdown: styles.dropdown },
    }),
    Button: Button.extend({ classNames: { root: styles.button } }),
    Alert: Alert.extend({
      classNames: { root: styles.alert, message: styles.alertMessage },
    }),
  },
});

export default function AdminProvider({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={theme} forceColorScheme="light">
      {children}
    </MantineProvider>
  );
}
