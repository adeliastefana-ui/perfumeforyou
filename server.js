// Учебный HTTP-сервер: раздаёт клиентские файлы и REST API каталога.

// JSON Server создаёт REST-маршруты из файла db.json. fileURLToPath преобразует URL модуля в путь ОС.
import jsonServer from 'json-server';
import { fileURLToPath } from 'node:url';
// Создаём сервер и маршрутизатор; абсолютный путь рассчитываем относительно server.js.
const server = jsonServer.create();
const router = jsonServer.router(fileURLToPath(new URL('./db.json', import.meta.url)));
// Подключаем стандартные middleware и раздаём содержимое public (HTML, CSS, JS, изображения).
server.use(jsonServer.defaults({ static: fileURLToPath(new URL('./public', import.meta.url)) }));
// Ограничение API: разрешаем методы чтения и OPTIONS, запрещаем изменение каталога через HTTP.
server.use((req, res, next) => {
    // 405 Method Not Allowed означает, что выбранный HTTP-метод не поддерживается.
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return res.status(405).json({error: 'Только чтение'});
    next();
});
// После проверки метода запрос передаётся маршрутизатору JSON Server.
server.use(router);
// По умолчанию сервер доступен на localhost:3000; переменная PORT позволяет выбрать другой порт.
server.listen(Number(process.env.PORT || 3000), '127.0.0.1', () => console.log('PerfumeForYou: http://127.0.0.1:' + (process.env.PORT || 3000)));
