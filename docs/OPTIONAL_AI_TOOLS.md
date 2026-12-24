# Дополнительные AI-генераторы

## Presenton

[Presenton](https://github.com/presenton/presenton) — отдельное приложение для генерации, редактирования и экспорта AI-презентаций. Оно запускается в Docker, а не внутри Vite-интерфейса студии.

Из корня репозитория:

```bash
docker compose -f docker-compose.presenton.yml up -d
```

Открой http://localhost:5001 и закончи первоначальную настройку. Для генерации подключи поддерживаемого провайдера модели в самом Presenton. Данные приложения сохраняются в `./data/presenton`.

Чтобы остановить:

```bash
docker compose -f docker-compose.presenton.yml down
```

Не публикуй порт 5001 в открытый интернет без отдельной настройки аутентификации и сетевой защиты.

## AutoPPT

[AutoPPT](https://github.com/xingjunm/autoppt) — набор инструкций для AI-агента и движок интерактивных HTML-учебных материалов. Это не npm-пакет и не обычная библиотека слайдов.

Установка Codex skill в отдельный проект:

```bash
git clone https://github.com/xingjunm/autoppt.git
cd autoppt
python3 install.py --agent codex --project /path/to/your/project
```

Для установки нужны Python 3 и инструменты, указанные в актуальной инструкции AutoPPT. После установки можно использовать навык из папки проекта. Проверь README и лицензию upstream-репозитория перед использованием и распространением его материалов.
