import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  experimental: {
    // Next.js 16's proxy layer caps the request body at 10MB by default.
    // Our /api/upload route accepts PDFs up to 50MB (MAX_BYTES in route.ts
    // + UploadDropzone.tsx), so without this raise the proxy truncates
    // large uploads and the multipart body fails to parse.
    proxyClientMaxBodySize: '50mb',
  },
  turbopack: {
    // Tells Turbopack where to find the lockfile so it doesn't warn about
    // not being able to resolve the workspace root.
    root: path.resolve(__dirname),
  },
}

export default nextConfig
