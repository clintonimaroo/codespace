import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig = {
images: {
    remotePatterns: [
    {
        protocol: "https",
        hostname: "pbs.twimg.com",
    },
    {
        protocol: "https",
        hostname: "i.postimg.cc",
    },
    {
        protocol: "https",
        hostname: "i.ibb.co",
    },
    {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
    },
    ],
    minimumCacheTTL: 31536000,
},
experimental: {
    reactCompiler: false,
},
};

export default withPayload(nextConfig);

