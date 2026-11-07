"use client";

import { OTHER_OPTION, PROFILE_FORM_COPY } from "@/lib/constants";
import { selectChoice } from "@/lib/format";
import type { ChoiceFieldProps } from "@/lib/types";
import { Field, Input, Select } from "@/components/ui";

export function ChoiceField({
  label,
  hint,
  value,
  options,
  onChange,
  required = false,
  placeholder = PROFILE_FORM_COPY.select,
  otherPlaceholder = PROFILE_FORM_COPY.otherPlaceholder,
  maxLength = 80,
}: ChoiceFieldProps) {
  const selectValue = selectChoice(options, value);
  const showOther = selectValue === OTHER_OPTION;
  const listed = options.filter((option) => option !== OTHER_OPTION);

  return (
    <Field label={label} hint={hint}>
      <Select
        required={required && !showOther}
        value={selectValue}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>
        {listed.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
        <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
      </Select>
      {showOther && (
        <Input
          className="mt-2"
          required={required}
          minLength={required ? 2 : undefined}
          maxLength={maxLength}
          placeholder={otherPlaceholder}
          value={value === OTHER_OPTION ? "" : value}
          onChange={(event) => onChange(event.target.value || OTHER_OPTION)}
        />
      )}
    </Field>
  );
}
