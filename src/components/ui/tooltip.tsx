import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> & {
    sideOffset?: number;
  }
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref} // ya es HTMLDivElement, compatible con Radix
      sideOffset={sideOffset}
      className={cn(
        "rounded-md bg-gray-900 px-2 py-1 text-sm text-white shadow-md animate-in fade-in-80",
        className
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
));
const TooltipProvider = TooltipPrimitive.Provider;
TooltipContent.displayName = "TooltipContent";

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
