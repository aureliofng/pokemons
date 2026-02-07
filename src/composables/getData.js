import { ref } from "vue";
import axios from "axios";

export const useGetData = () => {
  const data = ref(null);
  const loading = ref(true);
  const error = ref(null);

  const getData = async (url) => {
    try {
      const res = await axios.get(url);
      data.value = res.data;
    } catch (e) {
      console.error("Error fetching Pokémon data:", e);
    } finally {
      loading.value = false;
    }
  };

  return { getData, data, loading, error };
};

//"https://pokeapi.co/api/v2/pokemon?limit=100&offset=0"
