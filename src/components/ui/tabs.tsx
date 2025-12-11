// import React, { useState, createContext, useContext } from "react";
// import Button from "@/components/ui/button";

// type TabsContextType = {
//   activeIndex: number;
//   setActiveIndex: (i: number) => void;
// };

// const TabsContext = createContext<TabsContextType | null>(null);

// export function UiTabs({ children, defaultIndex = 0 }: { children: React.ReactNode; defaultIndex?: number }) {
//   const [activeIndex, setActiveIndex] = useState(defaultIndex);

//   return <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>{children}</TabsContext.Provider>;
// }

// export function UiTabList({ children }: { children: React.ReactNode }) {
//   return <div role="tablist" className="flex gap-2">{children}</div>;
// }

// export function UiTab({ index, children }: { index: number; children: React.ReactNode }) {
//   const ctx = useContext(TabsContext);
//   if (!ctx) return null;
//   const { activeIndex, setActiveIndex } = ctx;

//   const isActive = activeIndex === index;

//   return (
//     <Button
//       variant={isActive ? "shadow" : "ghost"}
//       onClick={() => setActiveIndex(index)}
//       aria-selected={isActive}
//       role="tab"
//     >
//       {children}
//     </Button>
//   );
// }

// export function UiTabPanels({ children }: { children: React.ReactNode }) {
//   return <div className="mt-4">{children}</div>;
// }

// export function UiTabPanel({ index, children }: { index: number; children: React.ReactNode }) {
//   const ctx = useContext(TabsContext);
//   if (!ctx) return null;
//   const { activeIndex } = ctx;

//   return <div role="tabpanel" hidden={activeIndex !== index}>{activeIndex === index ? children : null}</div>;
// }

// export default UiTabs;


import React from "react";
import { Tabs, Tab, type TabsProps } from "@heroui/react";

export interface HeroTabItem {
  key: string;
  title: string;
  content?: React.ReactNode;
  icon?: React.ReactNode;
}

export interface IHeroTabsProps {
  tabs: HeroTabItem[];

  /** controlled active tab */
  selectedKey?: string;

  /** default selected tab */
  defaultSelectedKey?: string;

  /** variations from HeroUI */
  variant?: TabsProps["variant"];
  color?: TabsProps["color"];
  size?: TabsProps["size"];

  /** show content area below tabs */
  showContent?: boolean;

  /** callback when user switches */
  onChange?: (key: string) => void;

  className?: string;
}

export default function UiTabs({
  tabs,
  selectedKey,
  defaultSelectedKey,
  variant = "solid",
  color = "primary",
  size = "lg",
  onChange,
  showContent = true,
  className,
}: IHeroTabsProps) {
  return (
    <Tabs
      selectedKey={selectedKey}
      defaultSelectedKey={defaultSelectedKey}
      variant={variant}
      color={color}
      size={size}
      onSelectionChange={(key) => onChange?.(key as string)}
      className={className}
    >
      {tabs.map((tab) => (
        <Tab
          key={tab.key}
          title={
            <div className="flex items-center gap-1">
              {tab.icon && <span>{tab.icon}</span>}
              {tab.title}
            </div>
          }
        >
          {showContent && tab.content}
        </Tab>
      ))}
    </Tabs>
  );
}
