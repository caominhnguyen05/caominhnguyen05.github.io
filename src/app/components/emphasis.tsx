/** Renders **marked** words as bold, so data files stay plain text. */
export default function Emphasis({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}
