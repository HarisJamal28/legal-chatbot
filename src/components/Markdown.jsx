import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cleanReply } from "../lib/text";

// dir="auto" lets each paragraph / list item pick its own direction, so Urdu and English can mix in one answer.
const auto = (Tag) => ({ node, ...props }) => <Tag dir="auto" {...props} />; // eslint-disable-line no-unused-vars

const components = {
  p: auto("p"), li: auto("li"), blockquote: auto("blockquote"),
  h1: auto("h3"), h2: auto("h3"), h3: auto("h4"), h4: auto("h4"), h5: auto("h4"), h6: auto("h4"),
  a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />, // eslint-disable-line no-unused-vars
  table: ({ node, ...props }) => <div className="md__table"><table {...props} /></div>, // eslint-disable-line no-unused-vars
};

// Renders the assistant's markdown. Raw HTML in the text is NOT rendered (react-markdown's safe default).
export default function Markdown({ text }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{cleanReply(text)}</ReactMarkdown>
    </div>
  );
}
