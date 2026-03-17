import { useLocalStorage } from './useLocalStorage';

type RouteFavItem = {
  path: string;
  title?: string;
  timestamp?: Date;
  type?: 'opened' | 'closed';
  count?: number;
};

export const useRouteFav = () => {
  const [routesFav, setRouteFav] = useLocalStorage<RouteFavItem[]>('route-fav', []);

  const addRouteToFav = (route: RouteFavItem) => {
    setRouteFav([...routesFav, route]);
  };

  const addRouteToFavWithPath = (route: string) => {
    const getCurrentTitle = () => {
      const title = document.title;
      return title.split('|')[0].trim() || 'Untitled';
    };
    setRouteFav([...routesFav, { path: route, title: getCurrentTitle(), timestamp: new Date(), type: 'opened' }]);
  };

  const removeRouteFromFav = (route: RouteFavItem) => {
    setRouteFav(routesFav.filter(r => r.path !== route.path));
  };

  const isRouteFav = (route: RouteFavItem) => {
    return routesFav.some(r => r.path === route.path);
  };


  const clearFav = () => {
    setRouteFav([]);
  };

  return {
    routesFav,
    addRouteToFav,
    addRouteToFavWithPath,
    removeRouteFromFav,
    isRouteFav,
    clearFav,
  };
};
