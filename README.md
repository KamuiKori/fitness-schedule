# fitness-schedule

Приложение для записи на тренировки. Расписание занятий, страница каждого занятия, список «Мои записи».

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Zustand

## Возможности

- Расписание тренировок в виде сетки карточек
- Страница занятия `/classes/[id]` с кнопкой «Записаться» / «Отменить запись»
- Страница `/profile` со списком занятий, на которые записан пользователь

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на http://localhost:3000.

## Тесты

```bash
npm test
```

## Структура

- `app/page.tsx` — расписание
- `app/classes/[id]/page.tsx` — страница занятия
- `app/profile/page.tsx` — мои записи
- `app/store/useBookingStore.ts` — хранилище записей (Zustand)
- `app/data/classes.ts` — данные занятий