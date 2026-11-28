import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-10 text-xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 text-lg font-semibold tracking-tight" {...props} />
  ),
  p: (props) => (
    <p className="mt-4 leading-relaxed text-foreground/80" {...props} />
  ),
  a: (props) => (
    <a
      className="font-medium text-foreground underline underline-offset-4"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-foreground/80" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-foreground/80" {...props} />
  ),
  code: (props) => (
    <code
      className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-sm dark:bg-white/10"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-4 overflow-x-auto rounded-xl bg-black/5 p-4 text-sm dark:bg-white/10"
      {...props}
    />
  ),
};
