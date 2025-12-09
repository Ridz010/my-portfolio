/** @type {import('next').NextConfig} */
const nextConfig = {
  theme: {
    extend: {
      fontFamily: {
        logo: ['var(--font-caveat)'],
        heading: ['var(--font-playfair)'],
        button: ['var(--font-poppins)'],
      },
    },
  },
};

export default nextConfig;
