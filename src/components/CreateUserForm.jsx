import { useState } from "react";
import {
  Button,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { Icon } from "@iconify/react";

const minLength = (n, label) => (value) =>
  value.trim().length < n ? `${label} debe tener al menos ${n} caracteres` : null;

const validateAge = (value) => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 120
    ? null
    : "La edad debe estar entre 1 y 120";
};

const validatePhone = (value) =>
  /^[+\d][\d\s()-]{6,}$/.test(value.trim()) ? null : "Teléfono no válido";

const validateBirthDate = (value) =>
  new Date(value) > new Date() ? "La fecha no puede ser futura" : null;

function Field({ label, name, type = "text", placeholder, validate }) {
  return (
    <TextField isRequired name={name} type={type} validate={validate}>
      <Label>{label}</Label>
      <Input placeholder={placeholder} variant="secondary" />
      <FieldError />
    </TextField>
  );
}

export function CreateUserForm({ onSubmit }) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));

    setSubmitting(true);
    await onSubmit({
      firstName: f.firstName.trim(),
      lastName: f.lastName.trim(),
      age: Number(f.age),
      gender: f.gender,
      phone: f.phone.trim(),
      email: f.email.trim(),
      birthDate: f.birthDate,
      address: { address: f.address.trim(), city: f.city.trim() },
      company: { title: f.title.trim() },
    });
    setSubmitting(false);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Fieldset className="w-full">
        <Fieldset.Group className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Nombre"
            name="firstName"
            placeholder="Emily"
            validate={minLength(2, "El nombre")}
          />
          <Field
            label="Apellido"
            name="lastName"
            placeholder="Johnson"
            validate={minLength(2, "El apellido")}
          />
          <Field
            label="Edad"
            name="age"
            type="number"
            placeholder="28"
            validate={validateAge}
          />

          <div className="flex flex-col gap-1">
            <Label htmlFor="gender">Género</Label>
            <select
              id="gender"
              name="gender"
              required
              defaultValue=""
              className="h-10 rounded-xl border border-black/20 bg-transparent px-3 text-sm"
            >
              <option value="" disabled>
                Selecciona...
              </option>
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
            </select>
          </div>

          <Field
            label="Teléfono"
            name="phone"
            type="tel"
            placeholder="+52 81 1234 5678"
            validate={validatePhone}
          />
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="emily@example.com"
          />
          <Field
            label="Fecha de nacimiento"
            name="birthDate"
            type="date"
            validate={validateBirthDate}
          />
          <Field
            label="Cargo"
            name="title"
            placeholder="Desarrolladora"
            validate={minLength(2, "El cargo")}
          />
          <Field
            label="Dirección"
            name="address"
            placeholder="Av. Constitución 123"
            validate={minLength(5, "La dirección")}
          />
          <Field
            label="Ciudad"
            name="city"
            placeholder="Monterrey"
            validate={minLength(2, "La ciudad")}
          />
        </Fieldset.Group>

        <Fieldset.Actions>
          <Button type="submit" isDisabled={submitting}>
            <Icon className="size-4" icon="gravity-ui:floppy-disk" />
            Guardar
          </Button>
          <Button slot="close" type="button" variant="tertiary">
            Cancelar
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}