import { lazy } from 'react';

// Lazy-импорты для компонентов
const ChatPage = lazy(() => import('../../pages/ChatPage'));
const SettingsPage = lazy(() => import('../../pages/SettingsPage'));
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'));

// Конфигурация маршрутов
export const routes = [
  {
    path: '/',
    element: ChatPage,
    name: 'Чат'
  },
  {
    path: '/chat/:id',
    element: ChatPage,
    name: 'Чат с ID'
  },
  {
    path: '/settings',
    element: SettingsPage,
    name: 'Настройки'
  },
  {
    path: '*',
    element: NotFoundPage,
    name: '404'
  }
];

// Типизация для маршрутов
export type RouteConfig = typeof routes;