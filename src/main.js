import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "bootstrap/dist/css/bootstrap.min.css";
import { createPinia } from "pinia";

const app = createApp(App);
const pinia = createPinia();

app.config.globalProperties.$mayus = (str) =>
  str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase() || "";

app.use(pinia);
app.use(router);

app.mount("#app");
