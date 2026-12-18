"use client";

import Image from "next/image";
import {
  Banknote,
  EyeOff,
  Heart,
  ListX,
  MessageSquareWarning,
  Phone,
  Plus,
  ShieldAlert,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import type {
  AvatarChoiceGroupProps,
  AvatarChoiceIcon,
  AvatarImageFocus,
} from "@/lib/types";

const GLYPH = {
  user: User,
  users: Users,
  heart: Heart,
  "user-plus": UserPlus,
  plus: Plus,
  "shield-alert": ShieldAlert,
  banknote: Banknote,
  "eye-off": EyeOff,
  phone: Phone,
  "list-x": ListX,
  "message-warning": MessageSquareWarning,
} as const;

export function AvatarGlyph({
  name,
  className = "size-6",
}: {
  name: AvatarChoiceIcon;
  className?: string;
}) {
  const Icon = GLYPH[name];
  return <Icon className={className} aria-hidden />;
}

export function AvatarChoiceGroup({
  label,
  hint,
  options,
  selected,
  multiple = false,
  onSelect,
  columnsClassName = "grid-cols-2 sm:grid-cols-4",
  size = "md",
}: AvatarChoiceGroupProps) {
  const avatarClass = size === "lg" ? "size-16 sm:size-20" : "size-12";

  return (
    <fieldset>
      <legend className="text-xs font-bold text-foreground/80">{label}</legend>
      {hint && (
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{hint}</p>
      )}
      <div
        role={multiple ? "group" : "radiogroup"}
        aria-label={label}
        className={`mt-2 grid gap-1.5 ${columnsClassName}`}
      >
        {options.map((option) => {
          const active = selected.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              role={multiple ? "checkbox" : "radio"}
              aria-checked={active}
              title={option.detail}
              onClick={() => onSelect(option.value)}
              className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl px-1 py-1.5 text-center transition-colors ${
                active ? "bg-primary/10" : "hover:bg-secondary/50"
              }`}
            >
              <span
                className={`relative flex ${avatarClass} items-center justify-center overflow-hidden rounded-full border-2 bg-secondary font-heading text-sm font-bold text-primary ${
                  active
                    ? "border-primary shadow-sm"
                    : "border-transparent ring-1 ring-border"
                }`}
              >
                {option.imageSrc ? (
                  <Image
                    src={option.imageSrc}
                    alt=""
                    fill
                    sizes={size === "lg" ? "80px" : "48px"}
                    className={imageFocusClass(option.imageFocus)}
                  />
                ) : option.icon ? (
                  <AvatarGlyph
                    name={option.icon}
                    className={size === "lg" ? "size-8" : "size-6"}
                  />
                ) : (
                  option.initials
                )}
              </span>
              <span
                className={`text-xs font-semibold leading-tight ${
                  active ? "text-primary" : "text-foreground/80"
                }`}
              >
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function imageFocusClass(focus: AvatarImageFocus = "center") {
  switch (focus) {
    case "portrait":
      return "object-cover object-[center_18%]";
    case "top":
      return "object-cover object-top";
    case "upper":
      return "object-cover object-[center_28%]";
    default:
      return "object-cover object-center";
  }
}
