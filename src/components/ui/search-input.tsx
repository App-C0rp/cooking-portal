"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { useRef } from "react";

import { Button } from "./button";
import { IconButton } from "./icon-button";
import { TextInput } from "./text-input";

interface SearchInputProps {
  label: string;
  submitLabel: string;
  clearLabel: string;
  value: string;
  onValueChange: (value: string) => void;
  onSearch: (query: string) => void;
}

export function SearchInput({
  label,
  submitLabel,
  clearLabel,
  value,
  onValueChange,
  onSearch,
}: SearchInputProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <form
      role="search"
      aria-label={label}
      className="flex flex-wrap items-end gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(value.trim());
      }}
    >
      <TextInput
        ref={input}
        label={label}
        value={value}
        type="search"
        className="[&::-webkit-search-cancel-button]:appearance-none"
        onChange={(event) => onValueChange(event.currentTarget.value)}
      />
      {value && (
        <IconButton
          type="button"
          icon={Cancel01Icon}
          label={clearLabel}
          onClick={() => {
            onValueChange("");
            input.current?.focus();
          }}
        />
      )}
      <Button type="submit" className="min-h-11">
        {submitLabel}
      </Button>
    </form>
  );
}
