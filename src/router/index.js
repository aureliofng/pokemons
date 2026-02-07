import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  linkActiveClass: "active",
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("../views/HomeView.vue"),
    },
    {
      path: "/pokemons",
      name: "Pokemons",
      component: () => import("../views/PokemonsWiew.vue"),
    },    
    {
      path: "/pokemons/:name",
      name: "Poke",
      component: () => import("../views/PokeWiew.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: () => import("../views/NotFoundView.vue"),
    },
        {
      path: "/favoritos",
      name: "Favoritos",
      component: () => import("../views/FavoritosView.vue"),
    }, 
    
  ],
});

export default router;
