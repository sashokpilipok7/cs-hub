"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@mantine/form";
import {
  Alert,
  Button,
  Group,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  TextInput,
} from "@mantine/core";
import { isAxiosError } from "axios";
import AdminPage from "@/components/adminPage";
import { MEMBER_ROLE_LABELS, MEMBER_STATUS_LABELS, routes } from "@/constants";
import { api_hub } from "@/lib/api";
import { validateEmail, validateRequired } from "@/lib/auth";
import {
  validateImageUrl,
  validatePastDate,
  type MemberCreate,
  type ClubOut,
  type MemberRoleOut,
  type MemberStatusOut,
} from "@/lib/members";
import { getMemberErrorMessage } from "@/lib/errors";
import { transformItemsToOptions, findItemIdByName } from "@/lib/transform";

import styles from "./style.module.css";

interface MemberFormValues {
  firstName: string;
  lastName: string;
  middleName: string;
  email: string;
  birthDate: string;
  joinDate: string;
  coverImageUrl: string;
  roleId: string | null;
  statusId: string | null;
  clubId: string | null;
}

interface FormOptions {
  clubs: ClubOut[];
  roles: MemberRoleOut[];
  statuses: MemberStatusOut[];
}

const EMPTY_OPTIONS: FormOptions = { clubs: [], roles: [], statuses: [] };

const initialFormValues: MemberFormValues = {
  firstName: "",
  lastName: "",
  middleName: "",
  email: "",
  birthDate: "",
  joinDate: "",
  coverImageUrl: "",
  roleId: null,
  statusId: null,
  clubId: null,
};

export default function MemberCreateForm() {
  const router = useRouter();
  const [options, setOptions] = useState(EMPTY_OPTIONS);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<MemberFormValues>({
    initialValues: initialFormValues,
    validate: {
      firstName: validateRequired,
      lastName: validateRequired,
      email: validateEmail,
      birthDate: validatePastDate,
      coverImageUrl: validateImageUrl,
      roleId: validateRequired,
      statusId: validateRequired,
    },
  });
  const { setValues } = form;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      api_hub.get<ClubOut[]>("/clubs", { signal }),
      api_hub.get<MemberRoleOut[]>("/member-roles", { signal }),
      api_hub.get<MemberStatusOut[]>("/member-statuses", { signal }),
    ])
      .then(([{ data: clubs }, { data: roles }, { data: statuses }]) => {
        setOptions({ clubs, roles, statuses });
        setValues((values) => ({
          roleId: values.roleId ?? findItemIdByName(roles, "member"),
          statusId: values.statusId ?? findItemIdByName(statuses, "active"),
        }));
        setHasLoadError(false);
      })
      .catch(() => {
        if (!signal.aborted) setHasLoadError(true);
      })
      .finally(() => {
        if (!signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, [setValues]);

  async function handleSubmit(values: MemberFormValues) {
    setError(null);
    const payload: MemberCreate = {
      first_name: values.firstName.trim(),
      last_name: values.lastName.trim(),
      middle_name: values.middleName.trim() || null,
      email: values.email.trim().toLowerCase(),
      birth_date: values.birthDate || null,
      join_date: values.joinDate || null,
      cover_image_url: values.coverImageUrl.trim() || null,
      role_id: Number(values.roleId),
      status_id: Number(values.statusId),
      club_id: values.clubId ? Number(values.clubId) : null,
    };
    try {
      await api_hub.post("/members", payload);
      form.reset();
      router.push(routes.adminMembers);
    } catch (err) {
      const message = getMemberErrorMessage(err);
      if (isAxiosError(err) && err.response?.status === 409) {
        form.setFieldError("email", message);
      } else {
        setError(message);
      }
    }
  }

  return (
    <AdminPage title="Новий учасник" isLoading={isLoading}>
      {hasLoadError && (
        <Alert role="alert">
          Не вдалося завантажити дані для форми. Спробуйте оновити сторінку
        </Alert>
      )}
      <Paper
        component="form"
        noValidate
        className={styles.wrapper}
        onSubmit={form.onSubmit(handleSubmit)}
      >
        <Stack gap={24}>
          <SimpleGrid
            cols={{ base: 1, xs: 2 }}
            spacing={24}
            verticalSpacing={12}
          >
            <TextInput
              label="Прізвище"
              placeholder="Введіть прізвище"
              required
              maxLength={100}
              {...form.getInputProps("lastName")}
            />
            <TextInput
              label="Ім'я"
              placeholder="Введіть ім'я"
              required
              maxLength={100}
              {...form.getInputProps("firstName")}
            />
            <TextInput
              label="По батькові"
              placeholder="Введіть по батькові"
              maxLength={100}
              {...form.getInputProps("middleName")}
            />
            <TextInput
              label="Email"
              type="email"
              placeholder="surname@kpnu.edu.ua"
              required
              maxLength={255}
              {...form.getInputProps("email")}
            />
            <TextInput
              label="Дата народження"
              type="date"
              {...form.getInputProps("birthDate")}
            />
            <TextInput
              label="У команді з"
              type="date"
              {...form.getInputProps("joinDate")}
            />
            <Select
              label="Роль"
              placeholder="Оберіть роль"
              required
              allowDeselect={false}
              data={transformItemsToOptions(
                options.roles,
                ({ name }) => MEMBER_ROLE_LABELS[name],
              )}
              {...form.getInputProps("roleId")}
            />
            <Select
              label="Статус"
              placeholder="Оберіть статус"
              required
              allowDeselect={false}
              data={transformItemsToOptions(
                options.statuses,
                ({ name }) => MEMBER_STATUS_LABELS[name],
              )}
              {...form.getInputProps("statusId")}
            />
            <Select
              label="Гурток"
              placeholder="Без гуртка"
              clearable
              data={transformItemsToOptions(options.clubs, ({ name }) => name)}
              {...form.getInputProps("clubId")}
            />
            <TextInput
              label="Посилання на фото"
              type="url"
              placeholder="https://"
              maxLength={500}
              {...form.getInputProps("coverImageUrl")}
            />
          </SimpleGrid>
          {error && <Alert role="alert">{error}</Alert>}
          <Group justify="flex-end" gap={12}>
            <Button
              component={Link}
              href={routes.adminMembers}
              className={styles.cancel}
            >
              Скасувати
            </Button>
            <Button
              type="submit"
              loading={form.submitting}
              disabled={isLoading || hasLoadError}
            >
              Створити
            </Button>
          </Group>
        </Stack>
      </Paper>
    </AdminPage>
  );
}
