import type { TranslationKey } from './i18n';

const russian = {
  Snip: 'Снимок',
  History: 'История',
  Settings: 'Настройки',
  'New Snip': 'Новый снимок',
  'Local MFR-1.5': 'Локальная MFR-1.5',
  'Local TexTeller': 'Локальная TexTeller',
  'Local screen2tex': 'Локальная screen2tex',
  'Paused {percent}%': 'Приостановлено {percent}%',
  'A picture of the formula, for slides and chat apps without LaTeX':
    'Картинка формулы для слайдов и чатов, где нет поддержки LaTeX',
  'Cancel {model} download': 'Отменить скачивание {model}',
  'Cancel Download': 'Отменить скачивание',
  'Copy Image': 'Копировать изображение',
  'Development build: the installer was saved to {file}':
    'Сборка для разработчиков: установщик сохранён в {file}',
  Discard: 'Удалить',
  'Discard {model} download': 'Удалить скачанную часть {model}',
  'Download cancelled. Download again to continue where it stopped.':
    'Скачивание отменено. Начните скачивание заново, чтобы продолжить с места остановки.',
  'Downloading OpenMathpix {version}...': 'Скачивание OpenMathpix {version}...',
  'Image saved: {file}': 'Изображение сохранено: {file}',
  Later: 'Позже',
  'OpenMathpix {version} is ready. Restart to install it; your data is kept.':
    'OpenMathpix {version} готов к установке. Перезапустите приложение, чтобы установить его; ваши данные сохранятся.',
  'Restart and Install': 'Перезапустить и установить',
  Resume: 'Продолжить',
  'Resume {model} download': 'Продолжить скачивание {model}',
  'Resume Download': 'Продолжить скачивание',
  'Save as PNG, or as SVG for sharp scaling in slides and documents':
    'Сохранить как PNG или SVG для чёткого масштабирования в слайдах и документах',
  'Save Image...': 'Сохранить изображение...',
  'Update download': 'Скачивание обновления',
  'Update failed: {message}': 'Ошибка обновления: {message}',
  'Copied as an image!': 'Скопировано как изображение!',
  'There is no result to copy yet.': 'Пока нет результата для копирования.',
  'This LaTeX cannot be turned into an image. Check the source for errors.':
    'Этот LaTeX нельзя преобразовать в изображение. Проверьте исходный код на ошибки.',
  'The update checksum file is invalid.': 'Файл контрольной суммы обновления недействителен.',
  'The update checksum does not match GitHub’s record.':
    'Контрольная сумма обновления не совпадает с записью на GitHub.',
  'The update has an unexpected size.': 'Размер обновления не соответствует ожидаемому.',
  'The downloaded update is incomplete or damaged. Please try again.':
    'Скачанное обновление неполное или повреждено. Попробуйте ещё раз.',
  'The update download stalled. Check your connection and try again.':
    'Скачивание обновления остановилось. Проверьте подключение и повторите попытку.',
  'Could not download the update.': 'Не удалось скачать обновление.',
  'Start OpenMathpix when I sign in': 'Запускать OpenMathpix при входе в систему',
  'It starts in the notification area, so the snip hotkey works right away.':
    'Приложение запускается в области уведомлений, поэтому горячая клавиша снимка работает сразу.',
  'Check for updates automatically': 'Проверять обновления автоматически',
  'Checks once a day and shows a notice at the top of the window when a new version is available.':
    'Проверяет раз в день и показывает уведомление вверху окна, когда доступна новая версия.',
  'Automatic update checks must be on or off.':
    'Автопроверка обновлений должна быть включена или выключена.',
  'OpenMathpix {version} is available.': 'Доступна OpenMathpix {version}.',
  'Download Update': 'Скачать обновление',
  'Open Download Page': 'Открыть страницу загрузки',
  'Remind Me Later': 'Напомнить позже',
  '{model} is installed. Choose it under Recognition Engine to use it.':
    '{model} установлена. Выберите её в разделе «Движок распознавания», чтобы начать работу.',
  'About {size} MB': 'Около {size} МБ',
  'About {size} MB download': 'Скачивание около {size} МБ',
  'Already have the model files, or prefer the PaddleOCR cloud API?':
    'Уже есть файлы модели или предпочитаете облачный API PaddleOCR?',
  'Also available from the View → Language menu.': 'Также доступно в меню «Вид → Язык».',
  'Best for long, multi-line and complex formulas.':
    'Лучший выбор для длинных, многострочных и сложных формул.',
  'Smallest download': 'Минимальный объём скачивания',
  'Fast and accurate on printed formulas; also reads handwriting.':
    'Быстро и точно распознаёт печатные формулы, а также рукописные.',
  'Change {model} storage location': 'Изменить место хранения {model}',
  'Checking and loading {model}...': 'Проверка и загрузка {model}...',
  'Choose a model': 'Выберите модель',
  'Clear History...': 'Очистить историю...',
  'Deletes every saved snip and its result. Settings and models are kept.':
    'Удаляет все сохранённые снимки и их результаты. Настройки и модели остаются.',
  Disconnect: 'Отключить',
  'Disconnect {model}': 'Отключить {model}',
  Done: 'Готово',
  Download: 'Скачать',
  'Download {model}': 'Скачать {model}',
  'Download, test or remove each model here. This does not change the engine in use.':
    'Здесь можно скачивать, проверять и удалять модели по отдельности. Используемый движок при этом не меняется.',
  'Downloading {percent}%': 'Скачивание {percent}%',
  'Fast and small. Handles most everyday formulas.':
    'Быстрая и небольшая. Подходит для большинства повседневных формул.',
  General: 'Общие',
  'Import {model}...': 'Импортировать {model}...',
  'Import...': 'Импортировать...',
  Language: 'Язык',
  'Loading {model}...': 'Загрузка {model}...',
  'Local Models': 'Локальные модели',
  'Matches the original formula': 'Совпадает с исходной формулой',
  'Model loaded in {seconds} s': 'Модель загружена за {seconds} с',
  'Most accurate': 'Самая точная',
  'Needs attention': 'Требует внимания',
  'Not installed': 'Не установлена',
  'Open {model} folder': 'Открыть папку {model}',
  'Open Settings': 'Открыть настройки',
  'Open the model folder': 'Открыть папку модели',
  Recognition: 'Распознавание',
  'Recognition history': 'История распознаваний',
  'Recognize a sample formula': 'Распознать пример формулы',
  'Recognize a sample formula with this model': 'Распознать пример формулы с этой моделью',
  'Recognized in {seconds} s': 'Распознано за {seconds} с',
  'Recognizing the sample formula...': 'Распознавание примера формулы...',
  'Recognizing with {model}...': 'Распознавание с помощью {model}...',
  'Sample formula image': 'Изображение примера формулы',
  'Sample formula test': 'Проверка на примере формулы',
  'Set up offline formula recognition. Your screenshots never leave this computer.':
    'Настройте распознавание формул офлайн. Ваши снимки не покидают этот компьютер.',
  'Settings sections': 'Разделы настроек',
  'Setup steps': 'Шаги настройки',
  'Snip a formula': 'Сделать снимок формулы',
  Test: 'Проверить',
  'Test {model}': 'Проверить {model}',
  'This continues in the background; you can switch to other apps.':
    'Процесс продолжается в фоне, можно переключиться на другие приложения.',
  'Try it': 'Попробовать',
  'Try it on a sample formula, then snip your own from any app.':
    'Попробуйте на примере формулы, а затем делайте снимки своих формул в любом приложении.',
  Uninstall: 'Удалить',
  'Uninstall {model}': 'Удалить {model}',
  'Use {model}': 'Использовать {model}',
  'Use a different {model} folder': 'Использовать другую папку {model}',
  'Welcome to OpenMathpix': 'Добро пожаловать в OpenMathpix',
  'History cleared.': 'История очищена.',
  Installed: 'Установлена',
  'Downloading...': 'Скачивание...',
  '{engine} stays in use until this model is installed.':
    'Пока эта модель не установлена, используется {engine}.',
  'Model uninstalled. Switched to {model}.': 'Модель удалена. Переключено на {model}.',
  'Model disconnected. Switched to {model}.': 'Модель отключена. Переключено на {model}.',
  'Most accurate offline model for long and complex formulas':
    'Самая точная офлайн-модель для длинных и сложных формул',
  'Fast offline model for printed and handwritten formulas':
    'Быстрая офлайн-модель для печатных и рукописных формул',
  'Downloading {model}...': 'Скачивание {model}...',
  '{model} is ready': '{model} готова',
  '{model} model download': 'Скачивание модели {model}',
  '{model} model files': 'Файлы модели {model}',
  'Offline formula recognition, about {size} MB, no API account needed':
    'Офлайн-распознавание формул, около {size} МБ, без учётной записи API',
  'Select an accessible folder containing the TexTeller model files.':
    'Выберите доступную папку с файлами модели TexTeller.',
  'Download all six original files from the linked TexTeller revision into one folder (without the onnx subfolder), then select that folder.':
    'Скачайте все шесть исходных файлов из указанной ревизии TexTeller в одну папку (без подпапки onnx), затем выберите эту папку.',
  'You can also download the six model files from Hugging Face and use Import Existing Model.':
    'Также можно скачать шесть файлов модели с Hugging Face и нажать «Импортировать существующую модель».',
  'TexTeller model is not ready. Download it or use Import Existing Model in Settings.':
    'Модель TexTeller не готова. Скачайте её или воспользуйтесь пунктом «Импортировать существующую модель» в настройках.',
  'Select an accessible folder containing the screen2tex model files.':
    'Выберите доступную папку с файлами модели screen2tex.',
  'Download the four original files from the linked screen2tex revision, then select the folder containing them.':
    'Скачайте четыре исходных файла из указанной ревизии screen2tex, затем выберите папку с ними.',
  'You can also download the four model files from Hugging Face and use Import Existing Model.':
    'Также можно скачать четыре файла модели с Hugging Face и нажать «Импортировать существующую модель».',
  'screen2tex model is not ready. Download it or use Import Existing Model in Settings.':
    'Модель screen2tex не готова. Скачайте её или воспользуйтесь пунктом «Импортировать существующую модель» в настройках.',
  'The local model is inactive. Download or import a model in Settings first.':
    'Локальная модель не активна. Сначала скачайте или импортируйте модель в настройках.',
  'Model removal was incomplete. Retry Uninstall Model in Settings.':
    'Модель удалена не полностью. Повторите «Удалить модель» в настройках.',
  Recommended: 'Рекомендуется',
  Inactive: 'Неактивен',
  'Checking...': 'Проверка...',
  'Connecting...': 'Подключение...',
  'Connect & Use': 'Подключить и использовать',
  Cancel: 'Отмена',
  'Choose an engine and complete its setup below.':
    'Выберите движок и завершите его настройку ниже.',
  'Choose a model folder outside the OpenMathpix installation folder so updates and uninstall can preserve it.':
    'Выберите папку модели вне папки установки OpenMathpix, чтобы она сохранялась при обновлении и удалении программы.',
  'Click Connect & Use to apply this engine. Other preferences save automatically.':
    'Нажмите «Подключить и использовать», чтобы применить этот движок. Остальные настройки сохраняются автоматически.',
  'Leave blank if your self-hosted server does not require authentication.':
    'Оставьте поле пустым, если ваш собственный сервер не требует аутентификации.',
  'Connect runs one test recognition request and enables this engine after success.':
    'При подключении выполняется один тестовый запрос на распознавание, после успеха движок включается.',
  'Removing model...': 'Удаление модели...',
  '{model} is installed': '{model} установлена',
  '{model} is not installed': '{model} не установлена',
  'Click New Snip in the top-right corner to start.':
    'Нажмите «Новый снимок» в правом верхнем углу, чтобы начать.',
  'Offline formula recognition, about 120 MB, no API account needed':
    'Офлайн-распознавание формул, около 120 МБ, без учётной записи API',
  or: 'или',
  'Choose one. The model is checked and enabled automatically.':
    'Выберите один вариант. Модель будет проверена и включена автоматически.',
  'Uninstall Model': 'Удалить модель',
  'Disconnect Model': 'Отключить модель',
  'Advanced model options': 'Дополнительные параметры модели',
  'Saved for future downloads. Existing model files stay where they are.':
    'Сохраняется для будущих загрузок. Существующие файлы модели остаются на месте.',
  'Use the mirror if the official download is slow or unavailable.':
    'Используйте зеркало, если официальная загрузка медленная или недоступна.',
  'Download these files into one folder, then choose Import Existing Model.':
    'Скачайте эти файлы в одну папку, затем выберите «Импортировать существующую модель».',
  'Model disconnected. Your files were kept.': 'Модель отключена. Ваши файлы сохранены.',
  'Local model uninstalled. Download or import a model to use it again.':
    'Локальная модель удалена. Скачайте или импортируйте модель, чтобы снова ею пользоваться.',
  'Testing connection...': 'Проверка подключения...',
  'Connection unavailable': 'Подключение недоступно',
  'Use Connect & Use to validate and enable this engine.':
    'Нажмите «Подключить и использовать», чтобы проверить и включить этот движок.',
  'Invalid local model state.': 'Недопустимое состояние локальной модели.',
  'Image exceeds 25 MB. Please capture a smaller formula region.':
    'Изображение превышает 25 МБ. Выделите область формулы меньшего размера.',
  'Automatic download': 'Автоматическая загрузка',
  'Or import an existing model': 'Или импортируйте существующую модель',
  'Import Existing Model...': 'Импортировать существующую модель...',
  'Model storage location': 'Место хранения модели',
  'Application data folder (default)': 'Папка данных приложения (по умолчанию)',
  'Change...': 'Изменить...',
  'Download folder: {path}': 'Папка для скачивания: {path}',
  'This location is saved for future downloads. Existing model files are kept in their current folder.':
    'Это расположение сохраняется для будущих загрузок. Существующие файлы модели остаются в текущей папке.',
  'Download the model automatically (about 120 MB), or import files you already have. Choose either option; both verify and configure the model for you.':
    'Скачайте модель автоматически (около 120 МБ) или импортируйте уже имеющиеся файлы. Выберите любой вариант — оба проверят и настроят модель.',
  'Already have the eight model files? Select their folder. No download is needed.':
    'Уже есть восемь файлов модели? Выберите их папку. Загрузка не потребуется.',
  'Model setup complete. Click New Snip in the top-right corner to start.':
    'Настройка модели завершена. Нажмите «Новый снимок» в правом верхнем углу, чтобы начать.',
  'Check the folder and retry verification, repair the download, or import a complete model below.':
    'Проверьте папку и повторите проверку, восстановите загрузку или импортируйте полную модель ниже.',
  'Verify Model': 'Проверить модель',
  'Repair Download': 'Восстановить загрузку',
  'Optional: download files in your browser': 'Необязательно: скачать файлы в браузере',
  'Use this only if automatic download is unavailable. Skip it if the model is already ready.':
    'Используйте только если автоматическая загрузка недоступна. Пропустите, если модель уже готова.',
  'MFR-1.5 model files': 'Файлы модели MFR-1.5',
  'Click Import Existing Model and choose the folder containing those files.':
    'Нажмите «Импортировать существующую модель» и выберите папку с этими файлами.',
  'Model maintenance': 'Обслуживание модели',
  'Clear files in the download folder above and release the selected model. Model files in other locations are kept.':
    'Очистите файлы в папке загрузки выше и отвяжите выбранную модель. Файлы модели в других расположениях сохранятся.',
  'PaddleOCR API': 'PaddleOCR API',
  'Recognition Engine': 'Движок распознавания',
  'Active engine: {engine}.': 'Активный движок: {engine}.',
  'The selected engine will activate after validation.':
    'Выбранный движок будет активирован после проверки.',
  Active: 'Активен',
  'Pending validation': 'Ожидает проверки',
  'Fast offline formula recognition on your CPU':
    'Быстрое офлайн-распознавание формул на вашем CPU',
  'Cloud or self-hosted service that also reads text, tables and documents':
    'Облачный сервис или собственный сервер, который также распознаёт текст, таблицы и документы',
  'Checking and applying recognition settings...':
    'Проверка и применение настроек распознавания...',
  'Applying changes...': 'Применение изменений...',
  'Changes will apply automatically when you finish typing.':
    'Изменения применятся автоматически после завершения ввода.',
  'Some changes could not be applied. Correct the fields below to try again.':
    'Некоторые изменения не удалось применить. Исправьте поля ниже и повторите попытку.',
  'Changes are saved and applied automatically.':
    'Изменения сохраняются и применяются автоматически.',
  'Previous settings remain active.': 'Прежние настройки остаются активными.',
  'Change the interface language in View → Language.':
    'Язык интерфейса можно изменить в меню «Вид → Язык».',
  'API Configuration': 'Конфигурация API',
  'API URL': 'URL API',
  'Access Token': 'Токен доступа',
  Hide: 'Скрыть',
  Show: 'Показать',
  'The connection is checked automatically before changes become active. For a self-hosted server without authentication, leave the Access Token empty.':
    'Подключение проверяется автоматически перед вступлением изменений в силу. Для собственного сервера без аутентификации оставьте токен доступа пустым.',
  Pipeline: 'Конвейер',
  'Pipeline: {pipeline}': 'Конвейер: {pipeline}',
  'General text (CJK + English)': 'Обычный текст (CJK и английский)',
  'Tables, formulas, charts, mixed layout': 'Таблицы, формулы, диаграммы и смешанная вёрстка',
  'Vision-language document parsing': 'Разбор документов с помощью визуально-языковой модели',
  'Upgraded vision-language document parsing':
    'Улучшенный разбор документов с помощью визуально-языковой модели',
  'Snip Hotkey': 'Горячая клавиша снимка',
  'Default Output Format': 'Формат вывода по умолчанию',
  LaTeX: 'LaTeX',
  Latex: 'LaTeX',
  Markdown: 'Markdown',
  Text: 'Текст',
  Image: 'Изображение',
  Theme: 'Тема',
  Light: 'Светлая',
  Dark: 'Тёмная',
  System: 'Системная',
  'History Limit': 'Лимит истории',
  About: 'О программе',
  'Local Formula Model': 'Локальная модель формул',
  'Download Pix2Text MFR-1.5 once (about 120 MB), or select an existing model folder. Files are verified and the model is tested automatically before it becomes available for offline recognition on your CPU.':
    'Скачайте Pix2Text MFR-1.5 один раз (около 120 МБ) или выберите существующую папку модели. Файлы проверяются, а модель автоматически тестируется, после чего становится доступна для офлайн-распознавания на вашем CPU.',
  'Snip a single formula with a small margin. Use PaddleOCR for text, tables, or mixed page layouts. No API account is needed for the local model.':
    'Сделайте снимок одной формулы с небольшим отступом. Для текста, таблиц или смешанных макетов страниц используйте PaddleOCR. Для локальной модели учётная запись API не нужна.',
  'Verifying local model files...': 'Проверка файлов локальной модели...',
  'Loading and testing local model...': 'Загрузка и тестирование локальной модели...',
  'Downloading MFR-1.5...': 'Загрузка MFR-1.5...',
  'Selecting and checking a model folder...': 'Выбор и проверка папки модели...',
  'Preparing local model...': 'Подготовка локальной модели...',
  'MFR-1.5 is ready': 'MFR-1.5 готова',
  'Checking local model...': 'Проверка локальной модели...',
  'Model setup needs attention': 'Требуется внимание к настройке модели',
  'Model has not been downloaded': 'Модель не загружена',
  'Clearing model cache...': 'Очистка кэша модели...',
  'MFR-1.5 model download': 'Загрузка модели MFR-1.5',
  'Preparing download...': 'Подготовка к скачиванию...',
  'Model folder: {path}': 'Папка модели: {path}',
  'This folder is remembered across restarts. Keep it in this location so the model stays available.':
    'Эта папка запоминается после перезапуска. Храните её здесь, чтобы модель оставалась доступной.',
  'Download Local Model': 'Скачать локальную модель',
  'Select Local Model': 'Выбрать локальную модель',
  'Clear Model Cache': 'Очистить кэш модели',
  'Clear downloaded model files and release the selected model. External model folders you selected are kept.':
    'Удалить скачанные файлы модели и отключить выбранную модель. Выбранные вами внешние папки модели сохранятся.',
  'Your previous model remains available.': 'Предыдущая модель остаётся доступной.',
  'If the download fails or times out, download the model files in your browser and use Select Local Model. Follow the manual download instructions below.':
    'Если скачивание не удалось или превысило время ожидания, скачайте файлы модели в браузере и используйте «Выбрать локальную модель». Следуйте инструкциям по ручному скачиванию ниже.',
  'Manual download': 'Ручное скачивание',
  'MFR-1.5 files on Hugging Face': 'Файлы MFR-1.5 на Hugging Face',
  'Open the supported model version:': 'Откройте поддерживаемую версию модели:',
  'Download all eight files listed below into the same folder, keeping their names.':
    'Скачайте все восемь файлов из списка ниже в одну папку, сохранив их имена.',
  'Click Select Local Model and choose the folder containing those files.':
    'Нажмите «Выбрать локальную модель» и выберите папку с этими файлами.',
  'Required model files (8)': 'Обязательные файлы модели (8)',
  'Local model validated and ready': 'Локальная модель проверена и готова',
  'Model cache cleared. You can download or select a model again.':
    'Кэш модели очищен. Вы можете снова скачать или выбрать модель.',
  'Checking model...': 'Проверка модели...',
  'Model ready': 'Модель готова',
  'Downloading model...': 'Скачивание модели...',
  'Verifying model...': 'Проверка файлов модели...',
  'Loading model...': 'Загрузка модели...',
  'Model unavailable': 'Модель недоступна',
  'Model download required': 'Требуется скачать модель',
  Configured: 'Настроено',
  'Not configured': 'Не настроено',
  'Recognizing...': 'Распознавание...',
  'Preparing model...': 'Подготовка модели...',
  Ready: 'Готово',
  'Setup needed': 'Требуется настройка',
  'Recognizing with MFR-1.5...': 'Распознавание с помощью MFR-1.5...',
  'Processing the formula on this device.': 'Формула обрабатывается на этом устройстве.',
  Copy: 'Копировать',
  Retry: 'Повторить',
  'Open Model Settings': 'Открыть настройки модели',
  'Verifying your local formula model': 'Проверка локальной модели формул',
  'Loading and testing your local formula model': 'Загрузка и проверка локальной модели формул',
  'Your local formula model is downloading': 'Скачивание локальной модели формул',
  'Set up local formula recognition': 'Настройка локального распознавания формул',
  'The model will be available when verification and initialization finish.':
    'Модель станет доступна после завершения проверки и инициализации.',
  'Download MFR-1.5 once (about 120 MB), or select an existing model folder, to recognize formulas offline.':
    'Скачайте MFR-1.5 один раз (около 120 МБ) или выберите существующую папку модели, чтобы распознавать формулы офлайн.',
  'View Model Status': 'Состояние модели',
  'View Download': 'Открыть скачивание',
  'No result yet. Capture a snip or paste an image.':
    'Результата пока нет. Сделайте снимок или вставьте изображение.',
  'No image captured.': 'Изображение не получено.',
  Captured: 'Снимок',
  'No LaTeX formula found. Try a clearer snip containing a single formula.':
    'Формула LaTeX не найдена. Попробуйте сделать более чёткий снимок с одной формулой.',
  'No LaTeX formulas found. Try PP-StructureV3 or PaddleOCR-VL pipeline.':
    'Формулы LaTeX не найдены. Попробуйте конвейер PP-StructureV3 или PaddleOCR-VL.',
  'Parse error: {message}': 'Ошибка разбора: {message}',
  'Search history...': 'Поиск по истории...',
  'Clear All': 'Очистить всё',
  'Clear all history?': 'Очистить всю историю?',
  'No history yet.': 'История пока пуста.',
  Delete: 'Удалить',
  'Drag to select a region. Press Esc or right-click to cancel.':
    'Проведите мышью, чтобы выбрать область. Нажмите Esc или щёлкните правой кнопкой для отмены.',
  'Selection too small. Select a larger area, or press Esc to cancel.':
    'Выбранная область слишком мала. Выберите область побольше или нажмите Esc для отмены.',
  'Could not load settings. Please reopen the app.':
    'Не удалось загрузить настройки. Перезапустите приложение.',
  'Could not start screen capture.': 'Не удалось запустить захват экрана.',
  'Unsupported file type': 'Неподдерживаемый тип файла',
  'Could not read the image file.': 'Не удалось прочитать файл изображения.',
  'Could not check the local model.': 'Не удалось проверить локальную модель.',
  'Recognition in progress. Please wait.': 'Распознавание выполняется. Подождите.',
  'No image found in the clipboard.': 'В буфере обмена нет изображения.',
  'Could not read the clipboard image.': 'Не удалось прочитать изображение из буфера обмена.',
  'Copied!': 'Скопировано!',
  'Recognized successfully. Copy failed; use the Copy button to retry.':
    'Распознано успешно. Не удалось скопировать; нажмите «Копировать», чтобы повторить.',
  'Could not copy. Please try again.': 'Не удалось скопировать. Попробуйте ещё раз.',
  'Could not update recognition history.': 'Не удалось обновить историю распознаваний.',
  'Could not load history.': 'Не удалось загрузить историю.',
  'Could not delete the history item.': 'Не удалось удалить запись из истории.',
  'Could not clear history.': 'Не удалось очистить историю.',
  'Could not apply this setting.': 'Не удалось применить эту настройку.',
  'Recognition failed': 'Распознавание не удалось',
  'Invalid settings.': 'Некорректные настройки.',
  'Unsupported OCR engine.': 'Неподдерживаемый движок OCR.',
  'Local model directory must be a valid path.':
    'Папка локальной модели должна быть указана корректным путём.',
  'API URL must be text.': 'URL API должен быть текстом.',
  'Enter a valid HTTP or HTTPS API URL.': 'Введите корректный URL API с протоколом HTTP или HTTPS.',
  'Enter an HTTP or HTTPS API URL without credentials or a fragment.':
    'Введите URL API с протоколом HTTP или HTTPS без учётных данных и фрагмента.',
  'Access Token must be text.': 'Токен доступа должен быть текстом.',
  'Snip Hotkey cannot be empty.': 'Горячая клавиша снимка не может быть пустой.',
  'Unsupported OCR pipeline.': 'Неподдерживаемый конвейер OCR.',
  'Unsupported output format.': 'Неподдерживаемый формат вывода.',
  'Unsupported theme.': 'Неподдерживаемая тема.',
  'Unsupported language.': 'Неподдерживаемый язык.',
  'History Limit must be a whole number between 10 and 500.':
    'Лимит истории должен быть целым числом от 10 до 500.',
  'Invalid snip hotkey. Use an accelerator such as CommandOrControl+Shift+S.':
    'Некорректная горячая клавиша снимка. Используйте сочетание вроде CommandOrControl+Shift+S.',
  'This snip hotkey is unavailable. Choose a different shortcut.':
    'Эта горячая клавиша снимка недоступна. Выберите другое сочетание.',
  'Enter an API URL before enabling PaddleOCR.': 'Укажите URL API перед включением PaddleOCR.',
  'API URL not configured. Please set it in Settings.':
    'URL API не указан. Задайте его в настройках.',
  'API URL not configured.': 'URL API не указан.',
  'Authentication failed. Check your Access Token and API URL in Settings.':
    'Ошибка аутентификации. Проверьте токен доступа и URL API в настройках.',
  'API rate limit reached. Please wait and retry.':
    'Достигнут лимит запросов API. Подождите и повторите.',
  'Request timed out. Please retry.': 'Время ожидания запроса истекло. Повторите.',
  'Cannot reach the API. Check your network and API URL in Settings.':
    'Не удаётся подключиться к API. Проверьте сеть и URL API в настройках.',
  'API endpoint not found (HTTP 404). Check your API URL in Settings.':
    'Конечная точка API не найдена (HTTP 404). Проверьте URL API в настройках.',
  'Unexpected PaddleOCR response. Check that the API URL points to an OCR endpoint.':
    'Неожиданный ответ PaddleOCR. Убедитесь, что URL API указывает на конечную точку OCR.',
  'A model operation is in progress. Please wait.': 'Выполняется операция с моделью. Подождите.',
  'Another model operation is in progress. Please wait.':
    'Выполняется другая операция с моделью. Подождите.',
  'Model is already ready. Clear the model cache before downloading again.':
    'Модель уже готова. Перед повторным скачиванием очистите кэш модели.',
  'Wait for model setup or recognition to finish before clearing the model cache.':
    'Дождитесь завершения настройки модели или распознавания, прежде чем очищать кэш модели.',
  'The local model cache is being cleared. Please wait.':
    'Локальный кэш модели очищается. Подождите.',
  'The model cache parent is not a regular application directory.':
    'Родительская папка кэша модели не является обычной папкой приложения.',
  'Invalid application model cache location.': 'Некорректное расположение кэша модели приложения.',
  'The model cache directory changed during cleanup.':
    'Папка кэша модели изменилась во время очистки.',
  'The model cache directory changed before cleanup could be cancelled.':
    'Папка кэша модели изменилась до того, как очистку удалось отменить.',
  'Cache cleanup failed.': 'Не удалось очистить кэш.',
  'Could not restore the model cache.': 'Не удалось восстановить кэш модели.',
  'The local model process has not exited. Please retry.':
    'Процесс локальной модели ещё не завершился. Повторите попытку.',
  'Select an absolute local model folder path.':
    'Выберите абсолютный путь к папке локальной модели.',
  'Select an accessible folder containing the MFR-1.5 model files.':
    'Выберите доступную папку с файлами модели MFR-1.5.',
  'Download all eight original files from the linked MFR-1.5 revision, then select the folder containing them.':
    'Скачайте все восемь исходных файлов привязанной ревизии MFR-1.5, затем выберите папку с ними.',
  'Model download cancelled or timed out. Please retry.':
    'Скачивание модели отменено или превысило время ожидания. Повторите.',
  'Could not connect to the model download server in time. Check your network or system proxy and retry.':
    'Не удалось вовремя подключиться к серверу скачивания моделей. Проверьте сеть или системный прокси и повторите.',
  'Could not reach the model download server. Check your network or system proxy and retry.':
    'Не удалось подключиться к серверу скачивания моделей. Проверьте сеть или системный прокси и повторите.',
  'You can also download the eight model files from Hugging Face and use Import Existing Model.':
    'Вы также можете скачать восемь файлов модели с Hugging Face и использовать «Импортировать существующую модель».',
  'MFR-1.5 model is not ready. Download it or use Import Existing Model in Settings.':
    'Модель MFR-1.5 не готова. Скачайте её или используйте «Импортировать существующую модель» в настройках.',
  'Local recognition is already running. Please wait.':
    'Локальное распознавание уже выполняется. Подождите.',
  'Invalid image or image exceeds 25 MB. Please crop a smaller formula.':
    'Изображение недействительно или превышает 25 МБ. Обрежьте формулу поменьше.',
  'Local recognition stopped. Please retry.':
    'Локальное распознавание остановлено. Повторите попытку.',
  'Local recognition timed out. Please crop a smaller formula and retry.':
    'Превышено время ожидания локального распознавания. Обрежьте формулу поменьше и повторите попытку.',
  'The local model process failed to start.': 'Не удалось запустить процесс локальной модели.',
  'The local model process exited. Please retry.':
    'Процесс локальной модели завершился. Повторите попытку.',
  'Local model returned no formula.': 'Локальная модель не вернула формулу.',
  'No display is available for screen capture.': 'Нет доступного дисплея для снимка экрана.',
  'The captured image is empty or invalid.': 'Снятое изображение пустое или некорректное.',
  'Secure token storage is unavailable. Enable your system keyring and try again.':
    'Безопасное хранилище токенов недоступно. Включите системную связку ключей и повторите попытку.',
  Result: 'Результат',
  'New Snip ({hotkey})': 'Новый снимок ({hotkey})',
  'Snip a formula to get LaTeX': 'Сделать снимок формулы, чтобы получить LaTeX',
  'Snip from any app': 'Снимок из любого приложения',
  'Paste an image': 'Вставить изображение',
  'Drop an image file here': 'Перетащите файл изображения сюда',
  'Drop the image to recognize it': 'Отпустите, чтобы распознать изображение',
  'Show the captured image': 'Показать снятое изображение',
  'Nothing to preview.': 'Нечего показать.',
  'LaTeX source': 'Исходный код LaTeX',
  'Markdown source': 'Исходный код Markdown',
  'Edit the source to correct the result; copies and history use your changes.':
    'Отредактируйте исходный код, чтобы исправить результат; при копировании и в истории будут использоваться ваши изменения.',
  Edited: 'Изменено',
  Reset: 'Сбросить',
  'The model was unsure about at least one symbol. Please check the result.':
    'Модель не уверена в одном или нескольких символах. Проверьте результат.',
  'Copy as': 'Копировать как',
  'Change the copy style in Settings.': 'Изменить стиль копирования можно в настройках.',
  'Plain LaTeX source': 'Исходный код LaTeX без оформления',
  'Inline math for Markdown and LaTeX documents':
    'Встроенная формула для документов Markdown и LaTeX',
  'Display math for Markdown and LaTeX documents':
    'Блочная формула для документов Markdown и LaTeX',
  'LaTeX display math': 'Блочная формула LaTeX',
  'Numbered LaTeX equation environment': 'Нумерованное окружение equation в LaTeX',
  'MathML, pastes as an editable equation in Microsoft Word':
    'MathML, вставляется в Microsoft Word как редактируемая формула',
  'Copied to clipboard': 'Скопировано в буфер обмена',
  'Copied as MathML': 'Скопировано как MathML',
  'Copy for InDesign': 'Копировать для InDesign',
  'In InDesign: Object > Insert MathML... → paste → >> → Place.':
    'В InDesign: Object > Insert MathML... → вставьте → >> → Place.',
  'Copy MathML for InDesign. In InDesign, choose Object > Insert MathML..., paste, click >> (Preview Expression), then Place.':
    'Копировать MathML для InDesign. В InDesign выберите Object > Insert MathML..., вставьте, нажмите >> (Preview Expression), затем Place.',
  'Copied as MathML. In InDesign: Object > Insert MathML... → paste → >> → Place.':
    'Скопировано как MathML. В InDesign: Object > Insert MathML... → вставьте → >> → Place.',
  'Could not convert the formula to MathML. Check the LaTeX source.':
    'Не удалось преобразовать формулу в MathML. Проверьте исходный код LaTeX.',
  'Click to open OpenMathpix': 'Нажмите, чтобы открыть OpenMathpix',
  'OpenMathpix is still running': 'OpenMathpix всё ещё работает',
  'Use the snip shortcut any time. To exit, right-click the tray icon and choose Exit.':
    'Используйте горячую клавишу снимка в любое время. Для выхода щёлкните правой кнопкой мыши значок в трее и выберите «Выход».',
  Close: 'Закрыть',
  'The snip hotkey {hotkey} is used by another application. Choose a different shortcut in Settings.':
    'Горячая клавиша снимка {hotkey} занята другим приложением. Выберите другую комбинацию в настройках.',
  'No key was received. If you pressed a shortcut, another application is probably using it. Try a different one.':
    'Клавиша не получена. Если вы нажали комбинацию, вероятно, её использует другое приложение. Попробуйте другую.',
  'This shortcut is used by another application, so it does not work. Choose a different shortcut, or close that application and retry.':
    'Эта комбинация занята другим приложением и не работает. Выберите другую или закройте то приложение и повторите попытку.',
  'Could not apply the copy style; copied plain LaTeX instead.':
    'Не удалось применить стиль копирования; вместо этого скопирован обычный LaTeX.',
  'Could not save your changes to history.': 'Не удалось сохранить изменения в истории.',
  Open: 'Открыть',
  'No matching history.': 'Подходящих записей в истории нет.',
  Snipping: 'Снимки',
  'After a snip': 'После снимка',
  'Show the result window': 'Показывать окно результата',
  'Bring OpenMathpix to the front to review and edit the result.':
    'Переводить OpenMathpix на передний план для просмотра и редактирования результата.',
  'Copy in the background': 'Копировать в фоне',
  'Stay in your current app. The result is copied and a notification appears.':
    'Оставайтесь в текущем приложении. Результат копируется, и появляется уведомление.',
  "Don't dim the screen while snipping": 'Не затемнять экран во время снимка',
  'The screen keeps its normal brightness while you select a region; only a blue outline marks the selection. Helpful if sudden changes in brightness are hard on your eyes.':
    'При выборе области экран сохраняет обычную яркость; выделение обозначается только синей рамкой. Полезно, если резкие изменения яркости раздражают глаза.',
  'Snipping without dimming must be on or off.':
    'Параметр «Не затемнять экран во время снимка» должен быть включён или выключен.',
  'Press the new shortcut. Esc cancels.': 'Нажмите новую комбинацию. Esc — отмена.',
  'Click to change': 'Нажмите, чтобы изменить',
  Output: 'Вывод',
  'Opened after recognition and copied automatically.':
    'Этот формат открывается после распознавания и копируется автоматически.',
  'LaTeX copy style': 'Стиль копирования LaTeX',
  'Used for automatic copying and the Copy button on the LaTeX tab.':
    'Используется для автоматического копирования и кнопки «Копировать» на вкладке LaTeX.',
  'Tidy local model LaTeX': 'Упорядочивать LaTeX локальной модели',
  'Removes extra spaces and redundant braces, e.g. b ^ { 2 } becomes b^{2}. The formula itself is unchanged. Applies to new recognitions.':
    'Удаляет лишние пробелы и лишние фигурные скобки, например b ^ { 2 } становится b^{2}. Сама формула не меняется. Применяется к новым распознаваниям.',
  'Appearance and History': 'Внешний вид и история',
  'Download source': 'Источник загрузки',
  'Hugging Face (official)': 'Hugging Face (официальный)',
  'hf-mirror.com (mirror)': 'hf-mirror.com (зеркало)',
  'Try the mirror if Hugging Face is slow or unreachable. Every file is verified with SHA-256 either way.':
    'Используйте зеркало, если Hugging Face работает медленно или недоступен. В любом случае каждый файл проверяется по SHA-256.',
  'Unsupported snip action.': 'Неподдерживаемое действие после снимка.',
  'Unsupported LaTeX copy style.': 'Неподдерживаемый стиль копирования LaTeX.',
  'LaTeX cleanup must be on or off.':
    'Параметр упорядочивания LaTeX должен быть включён или выключен.',
  'Unsupported model download source.': 'Неподдерживаемый источник загрузки модели.',
  'Invalid history update.': 'Некорректное обновление истории.',
  'Invalid clipboard text.': 'Некорректный текст в буфере обмена.',
  'OpenMathpix is finishing pending operations before exiting. Please wait.':
    'OpenMathpix завершает ожидающие операции перед выходом. Подождите.',
  'Choose Model Storage Location': 'Выберите место хранения модели',
  'Use This Location': 'Использовать это место',
  'Select Local {label} Model': 'Выберите локальную модель {label}',
  'Select Model': 'Выбрать модель',
  'Uninstall Local Model': 'Удалить локальную модель',
  'Delete the current local model files?': 'Удалить файлы текущей локальной модели?',
  'Disconnect the current model?': 'Отключить текущую модель?',
  'The model downloaded by OpenMathpix below will be deleted. You can download it again later. History and other settings are kept.':
    'Модель, скачанная ниже через OpenMathpix, будет удалена. Её можно будет скачать снова позже. История и другие настройки сохранятся.',
  'This model was imported from an existing folder. Its original files will be kept; only the connection is removed.':
    'Эта модель импортирована из существующей папки. Исходные файлы будут сохранены; удаляется только подключение.',
  'Delete Model': 'Удалить модель',
  'Save Formula Image': 'Сохранить изображение формулы',
  'PNG image': 'Изображение PNG',
  'SVG vector image': 'Векторное изображение SVG',
  'Install Update': 'Установить обновление',
  'OpenMathpix {version} is ready to install': 'OpenMathpix {version} готов к установке',
  'OpenMathpix will close, install the update and open again. Your settings, history and models are kept.':
    'OpenMathpix закроется, установит обновление и снова откроется. Настройки, история и модели сохранятся.',
  'Check for Updates': 'Проверить обновления',
  'OpenMathpix {version} is available': 'Доступна версия OpenMathpix {version}',
  'OpenMathpix is up to date': 'У вас последняя версия OpenMathpix',
  'Current version: {current}. Download the update here (about {size} MB), then restart to install it. Your settings, history and models are kept.':
    'Текущая версия: {current}. Скачайте обновление здесь (около {size} МБ), затем перезапустите приложение для установки. Настройки, история и модели сохранятся.',
  'Current version: {current}. Open the release page to download and install the update. Your settings and history are preserved.':
    'Текущая версия: {current}. Откройте страницу выпуска, чтобы скачать и установить обновление. Настройки и история сохранятся.',
  'Current version: {current}\nLatest public release: {latest}':
    'Текущая версия: {current}\nПоследний публичный выпуск: {latest}',
  'Release Notes': 'Примечания к выпуску',
  OK: 'ОК',
  'Could not check for updates': 'Не удалось проверить обновления',
  'Check your connection and try again. GitHub may be unavailable or rate limiting requests. You can also view releases in your browser.':
    'Проверьте подключение и повторите попытку. GitHub может быть недоступен или ограничивать частоту запросов. Вы также можете посмотреть выпуски в браузере.',
  'View Releases': 'Посмотреть выпуски',
  'Some changes or operations are still pending.': 'Есть незавершённые изменения или операции.',
  'Return to finish recognition or resolve save errors. Exiting now may lose unsaved changes.':
    'Вернитесь, чтобы завершить распознавание или исправить ошибки сохранения. Если выйти сейчас, несохранённые изменения могут быть потеряны.',
  'Return to App': 'Вернуться в приложение',
  'Exit Anyway': 'Всё равно выйти',
  'Saving changes and finishing operations…': 'Сохранение изменений и завершение операций…',
  'Formula images': 'Изображения формул',
  'JPEG quality': 'Качество JPEG',
  'Used when saving as JPEG. 1–100; default 95.':
    'Используется при сохранении в JPEG. Диапазон 1–100, по умолчанию 95.',
  'Image resolution (DPI)': 'Разрешение изображения (DPI)',
  'Used for copied and saved PNG, JPEG and TIFF images. 72–600; default 300. SVG stays vector.':
    'Используется для копирования и сохранения изображений PNG, JPEG и TIFF. Диапазон 72–600, по умолчанию 300. SVG остаётся векторным.',
  'JPEG quality must be a whole number between 1 and 100.':
    'Качество JPEG должно быть целым числом от 1 до 100.',
  'Image resolution must be a whole number between 72 and 600 DPI.':
    'Разрешение изображения должно быть целым числом от 72 до 600 DPI.',
  'Save as PNG, JPEG, TIFF or SVG. JPEG quality and image resolution are set in Settings.':
    'Сохранить как PNG, JPEG, TIFF или SVG. Качество JPEG и разрешение изображения задаются в настройках.',
  'JPEG image': 'Изображение JPEG',
  'TIFF image': 'Изображение TIFF',
  'Compress TIFF with LZW': 'Сжимать TIFF с помощью LZW',
  'Lossless compression; keeps TIFF smaller. Turn off to save uncompressed TIFF.':
    'Сжатие без потерь; уменьшает размер TIFF. Отключите, чтобы сохранять TIFF без сжатия.',
  'TIFF LZW compression must be on or off.': 'Сжатие TIFF LZW должно быть включено или отключено.',
  'Unsupported image format.': 'Неподдерживаемый формат изображения.',
} as const satisfies Record<TranslationKey, string>;

export default russian;
