import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"

import { Callout } from "./callout"

export function Reading({ source }: { source: string }) {
  return (
    <div className="reading">
      <MDXRemote
        source={source}
        components={{ Callout }}
        options={{
          parseFrontmatter: false,
          blockJS: true,
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        }}
      />
    </div>
  )
}
