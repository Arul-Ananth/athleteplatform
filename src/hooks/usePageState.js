import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function usePageState() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const state = params.get('state') || 'ready';

  const flags = useMemo(
    () => ({
      state,
      isLoading: state === 'loading',
      isEmpty: state === 'empty',
      isError: state === 'error'
    }),
    [state]
  );

  const onRetry = () => {
    navigate(0);
  };

  return { ...flags, onRetry };
}
