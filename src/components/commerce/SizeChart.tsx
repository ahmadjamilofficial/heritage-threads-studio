import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  SIZE_GUIDE_CHARTS,
  SIZE_GUIDE_NOTE,
  SIZE_GUIDE_ORDER,
  resolveSizeGuideCategory,
  type SizeGuideCategory,
} from "@/lib/size-guide";

export function SizeChart({
  defaultCategory,
  compact = false,
}: {
  defaultCategory?: string | null;
  compact?: boolean;
}) {
  const initialCategory = resolveSizeGuideCategory(defaultCategory);
  const [activeCategory, setActiveCategory] = useState<SizeGuideCategory>(initialCategory);

  useEffect(() => {
    setActiveCategory(resolveSizeGuideCategory(defaultCategory));
  }, [defaultCategory]);

  return (
    <div className={compact ? "space-y-2" : "space-y-3"}>
      <Tabs value={activeCategory} onValueChange={(value) => setActiveCategory(value as SizeGuideCategory)}>
        <div className="-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <TabsList className="inline-flex h-auto min-w-full justify-start gap-1.5 rounded-none bg-transparent p-0 sm:flex-wrap">
            {SIZE_GUIDE_ORDER.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="shrink-0 rounded-none border border-[#e5e5e5] bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#666666] data-[state=active]:border-[#1a1a1a] data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-white data-[state=active]:shadow-none"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {SIZE_GUIDE_ORDER.map((category) => {
          const chart = SIZE_GUIDE_CHARTS[category];

          return (
            <TabsContent key={category} value={category} className="mt-3 space-y-3 focus-visible:outline-none">
              <p className="border border-[#e5e5e5] bg-[#fafafa] px-3 py-2.5 text-[11px] leading-[1.6] text-[#555555] sm:px-4 sm:py-3 sm:text-[12px]">
                {chart.tip}
              </p>

              <div className="size-chart-scroll -mx-1 overflow-x-auto px-1">
                <table className="w-full min-w-[520px] border-collapse border border-[#e5e5e5] bg-white text-left text-[11px] sm:min-w-[600px] sm:text-[12px]">
                  <thead>
                    <tr className="bg-[#f5f5f5]">
                      <th className="sticky left-0 z-[1] min-w-[120px] border-b border-r border-[#e5e5e5] bg-[#f5f5f5] px-3 py-2.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#666666] sm:min-w-[140px] sm:px-4">
                        Measurement
                      </th>
                      {["S", "M", "L", "XL"].map((size) => (
                        <th
                          key={size}
                          className="min-w-[56px] border-b border-[#e5e5e5] px-3 py-2.5 text-center text-[9px] font-bold uppercase tracking-[0.1em] text-[#666666] sm:min-w-[64px]"
                        >
                          {size}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.rows.map(([label, ...values], rowIndex) => (
                      <tr key={label} className={rowIndex % 2 === 0 ? "bg-white" : "bg-[#fafafa]"}>
                        <td className="sticky left-0 z-[1] border-b border-r border-[#e5e5e5] bg-inherit px-3 py-2.5 font-medium text-[#1a1a1a] sm:px-4">
                          {label}
                        </td>
                        {values.map((value) => (
                          <td key={`${label}-${value}`} className="border-b border-[#e5e5e5] px-3 py-2.5 text-center text-[#555555]">
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[10px] text-[#888888] sm:hidden">Swipe the table horizontally to view all sizes.</p>
            </TabsContent>
          );
        })}
      </Tabs>

      <p className={`${compact ? "text-[10px]" : "text-[11px]"} leading-[1.5] text-[#888888]`}>{SIZE_GUIDE_NOTE}</p>
    </div>
  );
}
