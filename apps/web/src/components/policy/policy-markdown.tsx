import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const remarkPlugins = [remarkGfm];

// Which component draws each tag. Outside the component so tables don't remount.
const components: Components = {
  table: ({ children }) => <Table>{children}</Table>,
  thead: ({ children }) => <TableHeader>{children}</TableHeader>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  th: ({ children }) => (
    <TableHead className="whitespace-normal">{children}</TableHead>
  ),
  td: ({ children }) => (
    <TableCell className="align-top whitespace-normal">{children}</TableCell>
  ),
};

/** Draws the Markdown of a section, with the app's tables. */
export function PolicyMarkdown({ children }: { children: string }) {
  return (
    <div className="flex flex-col gap-3 leading-relaxed [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5">
      <Markdown remarkPlugins={remarkPlugins} components={components}>
        {children}
      </Markdown>
    </div>
  );
}
