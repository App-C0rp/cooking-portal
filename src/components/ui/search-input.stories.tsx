import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { SearchInput } from "./search-input";

const meta = {
  title: "UI/Search Input",
  component: SearchInput,
} satisfies Meta<typeof SearchInput>;
export default meta;

function Example() {
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  return (
    <div className="space-y-3">
      <SearchInput
        label="عبارة البحث"
        submitLabel="بحث"
        clearLabel="مسح البحث"
        value={value}
        onValueChange={setValue}
        onSearch={setQuery}
      />
      <p role="status">{query && `تم البحث عن: ${query}`}</p>
    </div>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
