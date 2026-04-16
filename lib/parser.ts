export function cleanText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\t/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

export function truncateForModel(text: string, maxChars = 12000) {
  if (text.length <= maxChars) return text
  return text.slice(0, maxChars)
}