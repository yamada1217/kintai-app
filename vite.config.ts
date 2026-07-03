import vue from "@vitejs/plugin-vue";
import path from "path";
import { defineConfig } from "vite";

import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

export default defineConfig({
  plugins: [
    vue(),

    // Element Plus の関数（ElMessageなど）を自動インポート
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),

    // Element Plus のコンポーネントを自動登録
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  server: {
    host: true,
  },
});
