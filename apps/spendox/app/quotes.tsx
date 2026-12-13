const quotes = {
  savings: ["Prioritizing savings", "Do not save what is left after spending, but spend what is left after saving.", "Warren Buffett"],
  debt: ["Avoiding debt", "Never spend your money before you have it.", "Thomas Jefferson"],
  costs: ["Watching small costs", "Beware of small expenses; a small leak will sink a great ship.", "Benjamin Franklin"],
  growth: ["Investing in growth", "Never begrudge the money you spend on your own education.", "Jim Rohn"],
} as const;

export default function Quote({ topic }: { topic: keyof typeof quotes }) {
  const [title, quote, author] = quotes[topic];
  return <figure className="spendox-quote print-hidden">
    <figcaption>{title}</figcaption>
    <blockquote>“{quote}”</blockquote>
    <p>Attributed to {author}</p>
  </figure>;
}
