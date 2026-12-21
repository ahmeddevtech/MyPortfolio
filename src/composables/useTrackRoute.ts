import { computed, type ComputedRef } from 'vue';
import { useRoute } from 'vue-router';

export function useTrackRoute(): ComputedRef<string> {
  const route = useRoute();
  const currentPath = computed<string>(() => route.path);
  return currentPath;
}
