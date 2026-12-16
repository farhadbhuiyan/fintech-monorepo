export interface DateFormatOptions {
  locale?: string;
  dateStyle?: "full" | "long" | "medium" | "short";
}

export function formatDate(
  date: Date | string,
  options: DateFormatOptions = {},
): string {
  const { locale = "en-US", dateStyle = "medium" } = options;

  const parsedDate = date instanceof Date ? date : new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Invalid date provided");
  }

  return new Intl.DateTimeFormat(locale, {
    dateStyle,
  }).format(parsedDate);
}
