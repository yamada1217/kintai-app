import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "@/App.vue";
import router from "@/router/index";
import { useAuthStore } from "@/stores/auth";
import "element-plus/dist/index.css";
import "@/styles/main.scss";

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);

const auth = useAuthStore(pinia);
auth.restoreUser();

app.use(router);
app.mount("#app");
