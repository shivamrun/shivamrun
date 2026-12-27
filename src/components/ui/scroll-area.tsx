"use client";

import {
  ScrollArea as ScrollAreaRoot,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import { cn } from "cn";
import type * as React from "react";

function ScrollArea({
  className,
  children,
  orientation = "vertical",
  viewportProps,
  ...props
}: React.ComponentProps<typeof ScrollAreaRoot> & {
  orientation?: React.ComponentProps<typeof ScrollAreaScrollbar>["orientation"];
  viewportProps?: React.ComponentProps<typeof ScrollAreaViewport>;
}) {
  return (
    <ScrollAreaRoot className={cn("relative", className)} {...props}>
      <ScrollAreaViewport
        {...viewportProps}
        className={cn(
          "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset focus-visible:outline-1",
          viewportProps?.className,
        )}
      >
        {children}
      </ScrollAreaViewport>
      <ScrollBar orientation={orientation} />
    </ScrollAreaRoot>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaScrollbar>) {
  return (
    <ScrollAreaScrollbar
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent",
        className,
      )}
      {...props}
    >
      <ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
    </ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
