import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useContadorStore = defineStore('contador', () => {
  const count = ref(0);

  const increment = () => {
    count.value++;
  };
  const decrement = () => {
    count.value--;
  };

  const double = computed(() => count.value * 2);

  return {
    count, increment, decrement, double
  };
});
