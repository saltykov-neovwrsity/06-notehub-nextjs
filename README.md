# NoteHub

Застосунок для створення, пошуку, перегляду й видалення нотаток. Сторінки списку та деталей отримують початкові дані на сервері й передають їх у кеш TanStack Query.

## Локальний запуск

Встановіть залежності командою `npm ci`. Скопіюйте `.env.example` у `.env.local` і задайте `NEXT_PUBLIC_NOTEHUB_TOKEN` з [NoteHub API](https://notehub-public.goit.study/api/docs/). Використовуйте навчальну колекцію, оскільки браузер отримує доступ до токена.

Запустіть `npm run dev` та відкрийте [localhost:3000](http://localhost:3000).

## Перевірки

```sh
npm run lint
npm run format:check
npm run build
```

Стилі на основі [GoIT NoteHub, hw-06](https://github.com/goitacademy/react-notehub-styles/tree/hw-06) поширюються за [ліцензією MIT](./LICENSE-GoIT).
