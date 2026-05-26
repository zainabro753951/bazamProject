// src/hooks/useQueryParams.jsx
import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useQueryParams() {
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);

  const get = useCallback((key) => searchParams.get(key), [location.search]);

  const set = useCallback(
    (key, value) => {
      const params = new URLSearchParams(location.search);
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      const newSearch = params.toString();
      const newPath = `${location.pathname}${newSearch ? `?${newSearch}` : ''}`;

      // Update URL without re-render
      window.history.replaceState({}, '', newPath);
      // Navigate for React Router compatibility
      navigate(newPath, { replace: true, state: location.state });
    },
    [location, navigate]
  );

  const deleteParam = useCallback(
    (key) => {
      const params = new URLSearchParams(location.search);
      params.delete(key);
      const newSearch = params.toString();
      const newPath = `${location.pathname}${newSearch ? `?${newSearch}` : ''}`;

      window.history.replaceState({}, '', newPath);
      navigate(newPath, { replace: true, state: location.state });
    },
    [location, navigate]
  );

  return {
    get,
    set,
    delete: deleteParam,
    toString: () => searchParams.toString(),
  };
}
