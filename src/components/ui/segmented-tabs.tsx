"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Tabs } from "@base-ui/react/tabs";
import { useCallback, useState, type ReactNode } from "react";

interface Segment {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

interface SegmentedTabsProps {
  label: string;
  segments: readonly Segment[];
  defaultValue?: string;
}

export function SegmentedTabs({
  label,
  segments,
  defaultValue,
}: SegmentedTabsProps) {
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  const readDirection = useCallback((node: HTMLDivElement | null) => {
    if (node)
      setDirection(getComputedStyle(node).direction === "rtl" ? "rtl" : "ltr");
  }, []);

  return (
    <DirectionProvider direction={direction}>
      <Tabs.Root
        ref={readDirection}
        defaultValue={
          defaultValue ?? segments.find((segment) => !segment.disabled)?.value
        }
      >
        <Tabs.List
          aria-label={label}
          className="inline-flex max-w-full gap-1 rounded-xl bg-muted p-1"
        >
          {segments.map(({ value, label, disabled }) => (
            <Tabs.Tab
              key={value}
              value={value}
              disabled={disabled}
              className="min-h-11 rounded-lg px-3 text-sm font-semibold data-active:bg-background data-active:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-50"
            >
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {segments.map(({ value, content }) => (
          <Tabs.Panel
            key={value}
            value={value}
            className="mt-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            {content}
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </DirectionProvider>
  );
}
