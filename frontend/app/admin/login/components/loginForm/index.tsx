"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, Button, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { validateEmail, validateRequired } from "@/lib/auth";
import { getAuthErrorMessage } from "@/lib/errors";
import { routes } from "@/constants";
import { api_hub } from "@/lib/api";
import { setAuthToken } from "@/lib/auth";
import styles from "./style.module.css";

export interface LoginPayload {
  email: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<LoginPayload>({
    initialValues: { email: "", password: "" },
    validate: { email: validateEmail, password: validateRequired },
  });

  async function handleSubmit({ email, password }: LoginPayload) {
    setError(null);
    try {
      const { data } = await api_hub.post("/login", { email, password });
      setAuthToken(data?.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      form.reset();
      router.push(routes.adminMembers);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  }

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap={12}>
        <TextInput
          label="Email"
          type="email"
          placeholder="Введіть email"
          autoComplete="email"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          label="Пароль"
          placeholder="Введіть пароль"
          autoComplete="current-password"
          {...form.getInputProps("password")}
        />
        <Button
          type="submit"
          loading={form.submitting}
          className={styles.submit}
        >
          Увійти
        </Button>
        {error && <Alert role="alert">{error}</Alert>}
      </Stack>
    </form>
  );
}
