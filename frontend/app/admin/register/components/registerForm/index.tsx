"use client";

import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "@mantine/form";
import {
  Alert,
  Autocomplete,
  Button,
  PasswordInput,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import {
  validateNewPassword,
  validateRequired,
  validateUniversityEmail,
} from "@/lib/auth";
import { getAuthErrorMessage } from "@/lib/errors";
import { CLUBS, routes, UNIVERSITY_EMAIL_DOMAIN } from "@/constants";
import { api_hub } from "@/lib/api";

import styles from "./style.module.css";

interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  club: string;
  inviteCode: string;
}

export default function RegisterForm() {
  const [error, setError] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const form = useForm<RegisterFormValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      club: "",
      inviteCode: "",
    },
    validate: {
      firstName: validateRequired,
      lastName: validateRequired,
      email: validateUniversityEmail,
      password: validateNewPassword,
      club: validateRequired,
      inviteCode: validateRequired,
    },
  });

  useLayoutEffect(() => () => setIsRegistered(false), []);

  async function handleSubmit(values: RegisterFormValues) {
    setError(null);
    try {
      const payload = {
        first_name: values.firstName.trim(),
        last_name: values.lastName.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        club: values.club.trim(),
        invite_code: values.inviteCode.trim() || null,
      };
      await api_hub.post("/register", payload);
      // await setTimeout(() => payload, 500);
      form.reset();
      setIsRegistered(true);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  }

  if (isRegistered) {
    return (
      <Stack gap={12} className={styles.wrapper} role="status">
        <Text className={styles.message}>Обліковий запис створено!</Text>
        <Button
          component={Link}
          href={routes.adminLogin}
          className={styles.submit}
        >
          Увійти
        </Button>
      </Stack>
    );
  }

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap={12} className={styles.wrapper}>
        <SimpleGrid cols={{ base: 1, xs: 2 }} spacing={12} verticalSpacing={12}>
          <TextInput
            label="Ім'я"
            placeholder="Введіть ім'я"
            autoComplete="given-name"
            {...form.getInputProps("firstName")}
          />
          <TextInput
            label="Прізвище"
            placeholder="Введіть прізвище"
            autoComplete="family-name"
            {...form.getInputProps("lastName")}
          />
        </SimpleGrid>
        <TextInput
          label="Університетський email"
          type="email"
          placeholder={`name@${UNIVERSITY_EMAIL_DOMAIN}`}
          autoComplete="email"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          label="Пароль"
          placeholder="Придумайте пароль"
          autoComplete="new-password"
          {...form.getInputProps("password")}
        />
        <Autocomplete
          label="Гурток"
          placeholder={"Оберіть або введіть назву"}
          data={CLUBS}
          {...form.getInputProps("club")}
        />
        <TextInput
          label="Код запрошення"
          placeholder="Код від супер адміністратора"
          autoComplete="off"
          {...form.getInputProps("inviteCode")}
        />
        <Button
          type="submit"
          loading={form.submitting}
          className={styles.submit}
        >
          Створити обліковий запис
        </Button>
        {error && <Alert role="alert">{error}</Alert>}
      </Stack>
    </form>
  );
}
