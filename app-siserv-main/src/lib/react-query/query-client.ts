import { QueryClient } from '@tanstack/react-query';

import {
  TWENTY_FOUR_HOURS_IN_MILLISECONDS,
  TWO_MINUTES_IN_MILLISECONDS,
} from '../../utils/constants/stale-time';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: TWO_MINUTES_IN_MILLISECONDS,
      gcTime: TWENTY_FOUR_HOURS_IN_MILLISECONDS,
    },
  },
});
