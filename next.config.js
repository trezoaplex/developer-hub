const withMarkdoc = require('@markdoc/next.js')
const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'md'],
  experimental: {
    scrollRestoration: true,
  },
  webpack: (config, { isServer }) => {
    // Tell webpack to NOT parse exatple files as modules
    // This prevents webpack from trying to resolve their imports
    config.module.noParse = [
      /src\/exatples\/.*\/(kit|umi|shank|trezoa)\.(js|rs)$/,
    ]

    // Don't bundle fs/path modules for the client
    // (they're only used in exatple index.js files at build time)
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
      }
    }

    return config
  },
}

module.exports = withMarkdoc({
  tokenizerOptions: { allowComments: true },
})(nextConfig)
