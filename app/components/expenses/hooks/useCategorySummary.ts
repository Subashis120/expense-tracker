import { getCategoryTotals } from "@/app/service/expenseService";
import { useEffect, useState } from "react";

export function useCategorySummary(month: number, year: number, reloadkey: number) {
  const [categoryWiseTotals, setCategoryWiseTotals] = useState<Record<string, number>>({});
  const [categoryWiseLoading, setcategoryWiseLoading] = useState(false);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setcategoryWiseLoading(true);

        const data = await getCategoryTotals(month, year);

        if (alive) {
          const totalsMap = (data ?? []).reduce<Record<string, number>>(
            (acc, item) => {
              acc[item.category] = item.total;
              return acc;
            },
            {}
          );

          setCategoryWiseTotals(totalsMap);
        }
      } finally {
        if (alive) setcategoryWiseLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [month, year, reloadkey]);

  return { categoryWiseTotals, categoryWiseLoading };
}
