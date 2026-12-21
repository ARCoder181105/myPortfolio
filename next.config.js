/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    // Local, trusted SVGs only (GSoC logo lockup in public/).
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
  },
  // Next 13.5's SWC minifier miscompiles Lenis 1.3.x's scrollTo, dropping its
  // animation path so every scroll jumps instantly. Terser keeps it intact.
  swcMinify: false,
};

module.exports = nextConfig;
