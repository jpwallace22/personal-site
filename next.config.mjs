import createMDX from "@next/mdx"

/**
 * @type {import('next').NextConfig}
 */
const config = {
  pageExtensions: ["ts", "tsx", "mdx"],
  reactCompiler: true,
  reactStrictMode: true,
  // Posts are read from disk per request when drafts are on, so the deployed
  // functions need the files.
  outputFileTracingIncludes: {
    "/**": ["./src/content/blog/**"],
  },
  redirects: async () => [
    {
      source: "/resume",
      destination: "/resume.pdf",
      permanent: true,
    },
  ],
}

const withMDX = createMDX({})

export default withMDX(config)
