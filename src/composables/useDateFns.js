import {
  addDays,
  format,
  isAfter,
  isBefore,
  parseISO,
  subDays,
} from "date-fns";

// import { useLocalization } from "@/composables/useLocalization";
import { arSA, enUS } from "date-fns/locale";
import { computed } from "vue";

export function useDateFns() {

  const localesMap = {
    en: enUS,
    ar: arSA,
  };

  const currentDateFnsLocale = computed(
    () => enUS
  );

  const formatDate = (date, pattern = "yyyy-MM-dd") => {
    if (!date) return "";
    return format(new Date(date), pattern, {
      locale: currentDateFnsLocale.value,
    });
  };

  const parseDate = (dateString) => {
    if (!dateString) return null;
    return parseISO(dateString);
  };

  return {
    formatDate,
    parseDate,
    addDays,
    subDays,
    isBefore,
    isAfter,
  };
}
