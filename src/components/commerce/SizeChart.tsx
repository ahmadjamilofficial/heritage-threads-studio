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
    <div className={compact ? "space-y-2.5" : "space-y-3"}>
      <Tabs
        value={activeCategory}
        onValueChange={(value) => setActiveCategory(value as SizeGuideCategory)}
      >
        <TabsList className="h-auto w-full justify-start gap-1.5 overflow-x-auto rounded-none bg-transparent p-0 pb-1">
          {SIZE_GUIDE_ORDER.map((category) => (
            <TabsTrigger
              key={category}
              value={category}
              className="shrink-0 rounded-full border border-[#d8d1c8] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5b5853] data-[state=active]:border-[#1f1d1a] data-[state=active]:bg-[#1f1d1a] data-[state=active]:text-white data-[state=active]:shadow-none"
            >
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        {SIZE_GUIDE_ORDER.map((category) => {
          const chart = SIZE_GUIDE_CHARTS[category];

          return (
            <TabsContent key={category} value={category} className="mt-4 space-y-4">
              <p className="border border-[#e6e0d8] bg-[#fbf8f4] px-4 py-3 text-[13px] leading-6 text-[#5b5853]">
                {chart.tip}
              </p>

              <div className="space-y-2.5 md:hidden">
                {chart.rows.map(([label, ...values], rowIndex) => (
                  <article
                    key={label}
                    className={`border border-[#e6e0d8] ${rowIndex % 2 === 0 ? "bg-white" : "bg-[#fcfaf7]"}`}
                  >
                    <div className="border-b border-[#f0ebe4] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5d594f]">
                      {label}
                    </div>
                    <div className="grid grid-cols-2 gap-px bg-[#f0ebe4]">
                      {["S", "M", "L", "XL"].map((size, index) => (
                        <div key={`${label}-${size}`} className="bg-white px-3 py-3">
                          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8b6f42]">
                            {size}
                          </div>
                          <div className="mt-1 text-[13px] text-[#1f1d1a]">{values[index]}</div>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="hidden overflow-x-auto border border-[#e6e0d8] bg-white md:block">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="bg-[#f8f5f0]">
                      <th className="min-w-[220px] border-b border-[#e6e0d8] px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.12em] text-[#5d594f]">
                        Measurement
                      </th>
                      {["S", "M", "L", "XL"].map((size) => (
                        <th
                          key={size}
                          className="border-b border-[#e6e0d8] px-4 py-3 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-[#5d594f]"
                        >
                          {size}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.rows.map(([label, ...values], rowIndex) => (
                      <tr key={label} className={rowIndex % 2 === 0 ? "bg-white" : "bg-[#fcfaf7]"}>
                        <td className="border-b border-[#f0ebe4] px-4 py-3 text-sm font-medium text-[#1f1d1a]">
                          {label}
                        </td>
                        {values.map((value) => (
                          <td
                            key={`${label}-${value}`}
                            className="border-b border-[#f0ebe4] px-4 py-3 text-center text-sm text-[#5b5853]"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>

      <p className={`${compact ? "text-[11px]" : "text-xs"} italic text-[#7a746c]`}>
        {SIZE_GUIDE_NOTE}
      </p>
    </div>
  );
}
