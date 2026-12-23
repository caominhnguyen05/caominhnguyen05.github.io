"use client";

// shadcn/ui Accordion (https://ui.shadcn.com/docs/components/accordion), with its default look
// removed so each use brings its own styles, and its content kept in the page while closed so
// that search engines still read it.
import type { ComponentProps } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";

function Accordion(props: ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem(props: ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item data-slot="accordion-item" {...props} />;
}

function AccordionTrigger(props: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger data-slot="accordion-trigger" {...props} />
    </AccordionPrimitive.Header>
  );
}

// The transition sits on an inner element because Radix turns it off on the content element itself
// while measuring it.
function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content data-slot="accordion-content" forceMount className="group/content" {...props}>
      <div className="invisible grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-250 group-data-[state=open]/content:visible group-data-[state=open]/content:grid-rows-[1fr] noscript:visible noscript:grid-rows-[1fr]">
        <div className="min-h-0 overflow-hidden">
          <div className={className}>{children}</div>
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
