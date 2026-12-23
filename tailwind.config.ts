import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
theme:{extend:{colors:{ivory:"#FBF7F2",blush:"#F3DDD8",wine:"#5E1B2E",charcoal:"#2B2B2B"},
fontFamily:{serif:["var(--f-serif)","Georgia","serif"],sans:["var(--f-sans)","system-ui","sans-serif"]}}},plugins:[]} satisfies Config;
