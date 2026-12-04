export function validDateOr<T>(
  date: string | undefined,
  fallback: T
): Date | T {
  if (!date) return fallback
  const parsed = new Date(`${date}T00:00:00Z`)
  return Number.isNaN(parsed.getTime()) ? fallback : parsed
}
