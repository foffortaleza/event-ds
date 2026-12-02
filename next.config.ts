import type { NextConfig } from 'next'

// The Figma Make preview loads the dev server from a different origin; allow only that host.
function figmaPreviewHost(): string | undefined {
  if (!process.env.FIGMA || !process.env.FIGMA_PUBLIC_URL) return undefined
  try {
    return new URL(process.env.FIGMA_PUBLIC_URL).hostname
  } catch {
    return undefined
  }
}

const previewHost = figmaPreviewHost()

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ['@fof-fortaleza/event-ds'],
  ...(previewHost ? { allowedDevOrigins: [previewHost] } : {}),
}

export default nextConfig
