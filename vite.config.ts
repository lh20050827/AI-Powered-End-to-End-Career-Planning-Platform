import devServer from "@hono/vite-dev-server"
import path from "path"
const __dirname = import.meta.dirname
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from "kimi-plugin-inspect-react"

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === "serve"
  return {
    plugins: [
      // 仅在 dev 模式下加载开发服务器插件
      ...(isDev ? [devServer({ entry: "api/boot.ts", exclude: [/^\/(?!api\/).*$/] })] : []),
      // inspectAttr 仅 dev 模式
      ...(isDev ? [inspectAttr()] : []),
      react(),
    ],
    server: {
      port: 3000,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@contracts": path.resolve(__dirname, "./contracts"),
        "@db": path.resolve(__dirname, "./db"),
        "db": path.resolve(__dirname, "./db"),
      },
    },
    envDir: path.resolve(__dirname),
    build: {
      outDir: path.resolve(__dirname, "dist/public"),
      emptyOutDir: true,
    },
  }
})
