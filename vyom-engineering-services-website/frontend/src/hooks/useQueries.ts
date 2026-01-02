import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetCanisterUrl() {
  const { actor, isFetching } = useActor();

  return useQuery<string | null>({
    queryKey: ['canisterUrl'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCanisterUrl();
    },
    enabled: !!actor && !isFetching,
  });
}
