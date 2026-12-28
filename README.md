# Проверка автоматического обновления сайта

Учебный статический сайт для практической работы 3.1.74. Сайт публикуется на GitHub Pages. Workflow сохраняет полный SHA коммита в `version.txt`, публикует каталог `public/` и проверяет доступность сайта и контрольную фразу.

## Локальный запуск

Откройте `public/index.html` в браузере. Для проверки Network нажмите F12 → Network; колонка Size/Transferred показывает `memory cache` или `disk cache`. Включите Disable cache и перезагрузите страницу для запроса без кеша.

## Публикация

После отправки изменений в `main` GitHub Actions собирает Pages artifact, публикует сайт и запускает smoke-test. Адрес сайта и версия появятся в выводе workflow и в `public/version.txt` на опубликованном сайте.

## Команды терминала VS Code

```powershell
cd путь\к\cosmos-check-lab
git init -b main
git add .
git commit -m "feat: создать учебный сайт космоса"
git remote add origin https://github.com/ВАШ_ЛОГИН/cosmos-check-lab.git
git push -u origin main
```

Для дальнейших изменений: `git add .`, `git commit -m "описание изменения"`, `git push`. После push Actions запускается автоматически. В VS Code можно выполнить те же Git-действия через Source Control.

В GitHub: Settings → Pages → Build and deployment → Source: GitHub Actions.

## Важное ограничение демонстрации

Это новый учебный репозиторий. Три учебных изменения можно создать отдельными коммитами, но старых запусков, кэша посетителей и снимков прежней версии до первой публикации у него нет. В отчёте реальные измерения отмечаются отдельно от демонстрационных.
