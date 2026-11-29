/* Do'kon paneli — rus tili (UZ/RU tugmasi). Sahifadagi o'zbekcha matnlar shu lug'at bo'yicha almashtiriladi.
   Kalit — boshidagi emoji/belgi va oxiridagi «:», «…», «*», «→» siz matn. Yangi matn qo'shsangiz — shu yerga ham yozing. */
(function () {
  "use strict";
  const RU = {
    // menyu va sarlavhalar
    "Savdo": "Продажи", "Dashboard": "Дашборд", "Buyurtmalar": "Заказы", "Murojaatlar": "Обращения", "Mijozlar": "Клиенты",
    "Baholar": "Отзывы", "Katalog va ombor": "Каталог и склад", "Mahsulotlar": "Товары", "Kategoriya va brendlar": "Категории и бренды",
    "Ombor": "Склад", "Xaridlar (kirim)": "Закупки (приход)", "Marketing": "Маркетинг", "Promo-kodlar": "Промокоды",
    "Rassilka": "Рассылка", "Sozlamalar": "Настройки", "Do'kon va brend": "Магазин и бренд", "Yetkazish hududlari": "Зоны доставки",
    "Bot matnlari": "Тексты бота", "Xodimlar": "Сотрудники", "Hisobot va zaxira": "Отчёты и бэкап", "Do'kon paneli": "Панель магазина",
    "Menyu": "Меню", "Chiqish": "Выйти", "Buyurtma ID, telefon yoki ism": "ID заказа, телефон или имя",
    // davrlar, holatlar
    "Bugun": "Сегодня", "7 kun": "7 дней", "30 kun": "30 дней", "90 kun": "90 дней", "Barcha vaqt": "Всё время",
    "Yangi": "Новый", "Qabul qilindi": "Принят", "Yig'ilmoqda": "Собирается", "Yo'lda": "В пути", "Yetkazildi": "Доставлен",
    "Bekor qilingan": "Отменён", "Qaytarilgan": "Возвращён", "Faol": "Активные", "Chek tekshiruvi": "Проверка чеков",
    "Yakunlangan": "Завершён", "Bekor": "Отмена", "Hammasi": "Все", "Ochiq": "Открыто", "Tasdiqlangan": "Одобрено",
    "Rad etilgan": "Отклонено", "Hal qilingan": "Решено", "Hit": "Хит", "Top": "Топ", "Kirim": "Приход", "Sotuv": "Продажа",
    "Tuzatish": "Корректировка", "Foiz (%)": "Процент (%)", "Qat'iy summa (so'm)": "Фикс. сумма (сум)",
    "Bepul yetkazish": "Бесплатная доставка", "Jarayonda": "В процессе", "Hal qilindi": "Решено",
    "To'lov kutilmoqda": "Ожидается оплата", "To'lov tasdiqlanmagan": "Оплата не подтверждена", "to'langan": "оплачен",
    "to'lanmagan": "не оплачен", "chek": "чек", "chek rad etilgan": "чек отклонён", "Bloklangan": "Заблокирован",
    "Bloklanganlar": "Заблокированные", "Yashirin": "Скрыт", "Sotuvda": "В продаже", "Sotuvda yo'q": "Нет в продаже",
    "Vaqtincha to'xtatilgan": "Временно остановлено", "Doim ochiq": "Всегда открыто", "Kam qolgan": "Мало осталось",
    "Hammasi yetarli ✅": "Всего достаточно ✅", "botni bloklagan": "заблокировал бота", "mahsulot yashirin": "товар скрыт",
    // dashboard
    "Tushum": "Выручка", "Yalpi foyda": "Валовая прибыль", "O'rtacha chek": "Средний чек", "Top mahsulotlar": "Топ товаров",
    "Kunlik tushum va foyda": "Выручка и прибыль по дням", "Ko'rsatkichlar": "Показатели", "Jami foydalanuvchilar": "Всего пользователей",
    "Yangi foydalanuvchilar": "Новые пользователи", "Buyurtma bergan mijozlar": "Клиенты с заказами", "Ochiq murojaatlar": "Открытые обращения",
    "Javobsiz chatlar": "Чаты без ответа", "Tekshiriladigan cheklar": "Чеки на проверку", "Yangi buyurtma keldi!": "Новый заказ!",
    "Past baholar (1–3)": "Низкие оценки (1–3)", "Jami qoldiq": "Общий остаток", "Do'konni ishga tushirish": "Запуск магазина",
    "Ochish": "Открыть", "yetkazilmagan buyurtmalar": "недоставленные заказы", "Hali yakunlangan buyurtma yo'q": "Завершённых заказов пока нет",
    "Foyda": "Прибыль", "Sotilgan": "Продано", "Oxirgi buyurtma": "Последний заказ", "O'rtacha baho": "Средняя оценка",
    // buyurtma
    "Buyurtma": "Заказ", "Mijoz": "Клиент", "Telefon": "Телефон", "Manzil": "Адрес", "Hudud": "Регион", "Summa": "Сумма",
    "Holat": "Статус", "To'lov": "Оплата", "To'lovlar": "Платежи", "Mas'ul": "Ответственный", "Olish usuli": "Способ получения",
    "Yetkazib berish": "Доставка", "Olib ketish": "Самовывоз", "Chegirma": "Скидка", "Tarix": "История", "Chat": "Чат",
    "Xabar": "Сообщение", "Holat rasmlari": "Фото статусов", "Bu bo'limda buyurtma yo'q": "В этом разделе нет заказов",
    "Bu bo'limda murojaat yo'q": "В этом разделе нет обращений", "Buyurtma summasi": "Сумма заказа",
    "Holat yangilandi, mijozga xabar yuborildi": "Статус обновлён, клиенту отправлено сообщение",
    "Bekor qilish sababi (mijozga yuboriladi)": "Причина отмены (отправляется клиенту)", "Bekor qilish": "Отменить",
    "Rad etish": "Отклонить", "Rad etish sababi": "Причина отказа", "Rad etish sababi (mijozga yuboriladi)": "Причина отказа (отправляется клиенту)",
    "Rad etish sababini yozing — u mijozga yuboriladi": "Укажите причину отказа — она будет отправлена клиенту",
    "To'lovni tasdiqlash": "Подтвердить оплату", "Naqdga o'tkazish": "Перевести на наличные", "Karta orqali to'lov": "Оплата картой",
    "Mijoz hali chek yubormagan.": "Клиент ещё не отправил чек.", "Chek tasdiqlangach avtomatik qabul qilinadi": "Принимается автоматически после подтверждения чека",
    "IMEI / seriya raqami": "IMEI / серийный номер", "IMEI ni saqlash": "Сохранить IMEI", "Izoh (mijozga yuboriladi)": "Комментарий (отправляется клиенту)",
    "Rasm (mijozga botda yuboriladi)": "Фото (отправляется клиенту в бот)", "Yuklash va yuborish": "Загрузить и отправить",
    "Mijozga xabar": "Сообщение клиенту", "Xabarlar yo'q": "Сообщений нет", "Yangi xabar yo'q": "Новых сообщений нет",
    "Buyurtma yakunlangan — chat yopilgan. Mijoz bilan telefon orqali bog'laning yoki «Murojaatlar» bo'limidan foydalaning.":
      "Заказ завершён — чат закрыт. Свяжитесь с клиентом по телефону или используйте раздел «Обращения».",
    "Buyurtma topilmadi — mijozlar bo'limida qidiring": "Заказ не найден — поищите в разделе клиентов",
    "Masalan: qadoqlandi": "Например: упакован", "BTS/taksi — mijoz to'laydi": "BTS/такси — платит клиент", "mijoz iltimosiga ko'ra": "по просьбе клиента",
    "Qaytarish (omborga)": "Возврат (на склад)", "Qaytarish (nuqsonli)": "Возврат (брак)",
    "Mijoz bilan telefon orqali bog'laning, so'ng qaror qabul qiling — mijozga botda xabar boradi.":
      "Свяжитесь с клиентом по телефону, затем примите решение — клиент получит сообщение в боте.",
    // mijozlar, baholar
    "ID, @username, telefon yoki ism": "ID, @username, телефон или имя", "ID, telefon yoki ism": "ID, телефон или имя",
    "Bloklash sababi (mijozga ko'rsatiladi, ixtiyoriy)": "Причина блокировки (видна клиенту, необязательно)",
    "Mijoz blokdan chiqarilsinmi?": "Разблокировать клиента?", "Mijoz o'chirildi": "Клиент удалён",
    "Mijoz o'chirilsinmi? (savati, sevimlilari va obunalari ham o'chadi)": "Удалить клиента? (корзина, избранное и подписки тоже удалятся)",
    "Baho": "Оценка", "Baholar yo'q": "Отзывов нет", "Baho o'chirildi": "Отзыв удалён",
    "Baho o'chirilsinmi? Reytingdan ham olib tashlanadi.": "Удалить отзыв? Он будет убран и из рейтинга.",
    "Murojaat o'chirildi": "Обращение удалено", "Xabar o'chirilsinmi? (Telegramdagi nusxasi qoladi)": "Удалить сообщение? (копия в Telegram останется)",
    "Rasm o'chirilsinmi? (mijozga yuborilgan xabar Telegramda qoladi)": "Удалить фото? (сообщение в Telegram останется)",
    // mahsulotlar
    "Mahsulot": "Товар", "Mahsulot qo'shish": "Добавить товар", "Mahsulot qo'shing": "Добавьте товар", "Mahsulot topilmadi": "Товар не найден",
    "Mahsulot muharriri": "Редактор товара", "Nomi, brend yoki SKU": "Название, бренд или SKU", "Mahsulot, brend yoki SKU": "Товар, бренд или SKU",
    "Barcha kategoriyalar": "Все категории", "Kategoriya": "Категория", "Brend": "Бренд", "Brendlar": "Бренды", "Kategoriyalar": "Категории",
    "Nomi (uz)": "Название (uz)", "Nomi (ru)": "Название (ru)", "Nomi": "Название", "Tavsif (uz)": "Описание (uz)", "Tavsif (ru)": "Описание (ru)",
    "Narx, so'm": "Цена, сум", "Tannarx": "Себестоимость", "Qoldiq": "Остаток", "Variant": "Вариант", "Variantlar": "Варианты",
    "Variant turlari": "Типы вариантов", "Tur qo'shish": "Добавить тип", "Variant turlari yo'q — bitta narx.": "Типов вариантов нет — одна цена.",
    "Birinchi narxni hammasiga": "Первую цену — всем", "Narx va qoldiq": "Цена и остаток", "Galereya": "Галерея", "Rasm yuklash": "Загрузить фото",
    "Hali rasm yo'q": "Фото пока нет", "Rasm yo'q": "Нет фото", "Rasm formati: 3:4 (tik)": "Формат фото: 3:4 (вертикальный)",
    "Xarakteristikalar": "Характеристики", "Xarakteristika yo'q": "Характеристик нет", "Maydon": "Поле", "Qator": "Строка",
    "Belgilar va chegirma": "Метки и скидка", "Chegirma, %": "Скидка, %", "Chegirma tugashi": "Окончание скидки",
    "Kafolat, oy": "Гарантия, мес", "Faol (vitrinada ko'rinadi)": "Активен (виден на витрине)", "Sotuvda (vitrinada ko'rinadi)": "В продаже (виден на витрине)",
    "Ko'rinishi": "Вид", "Tahrirlash": "Редактировать", "O'chirish": "Удалить", "Saqlash": "Сохранить", "Yopish": "Закрыть",
    "Qo'shish": "Добавить", "Yuborish": "Отправить", "Yuklash": "Загрузить", "Yuklab olish": "Скачать", "Amallar": "Действия",
    "Variant o'chirildi": "Вариант удалён", "Variantni o'chirish": "Удалить вариант", "variantni tanlang": "выберите вариант",
    "Fayldan yuklash": "Загрузить из файла", "Qo'lda yaratish": "Создать вручную", "Shablondan": "Из шаблона",
    "Tovar kartochkasini yaratish": "Создать карточку товара", "Shablonni Excel formatida yuklab oling": "Скачайте шаблон в формате Excel",
    "Shablonga tovarlar haqidagi ma'lumotlarni kiriting": "Заполните шаблон данными о товарах", "Tayyor faylni yuklang": "Загрузите готовый файл",
    "Tayyor faylni biriktiring": "Прикрепите готовый файл", "Faylni yuklab olish": "Скачать файл", "Ustunlar nomi va tartibini o'zgartirmang.": "Не меняйте названия и порядок столбцов.",
    "Uzum Market shabloni ham qabul qilinadi.": "Шаблон Uzum Market тоже принимается.",
    "Plyusni bosing yoki faylni shu maydonga olib keling (.xlsx)": "Нажмите плюс или перетащите файл сюда (.xlsx)",
    "Kategoriyasiz (umumiy shablon)": "Без категории (общий шаблон)", "Xarakteristikalar shabloni": "Шаблон характеристик",
    "Demo mahsulotlar o'chirildi": "Демо-товары удалены", "Barcha demo mahsulotlar o'chirilsinmi? (O'zingiz qo'shganlar qoladi)": "Удалить все демо-товары? (добавленные вами останутся)",
    "Har bir variant turining nomi va qiymatlari bo'lsin": "У каждого типа варианта должны быть название и значения",
    "Qiymatlar vergul bilan: Qora, Oq": "Значения через запятую: Чёрный, Белый",
    // ombor, xaridlar
    "Faqat kam qolganlar": "Только заканчивающиеся", "Kirim qilish": "Оформить приход", "Yangi kirim": "Новый приход", "Xarid": "Закупка",
    "Xaridlar": "Закупки", "Kirimlar tarixi": "История приходов", "Yetkazib beruvchi": "Поставщик", "Yetkazib beruvchilar": "Поставщики",
    "Kelish narxi": "Цена закупки", "Kirimni saqlash (qoldiq oshadi)": "Сохранить приход (остаток увеличится)", "Kirimni o'chirish": "Удалить приход",
    "Kirim saqlandi, qoldiq oshdi": "Приход сохранён, остаток увеличен", "Kirim o'chirildi, qoldiq qaytarildi": "Приход удалён, остаток возвращён",
    "Hali kirim yo'q": "Приходов пока нет", "Harakatlar tarixi": "История движений", "Harakat yo'q": "Движений нет", "O'zgarish": "Изменение",
    "Tannarx (partiyalar)": "Себестоимость (партии)", "FIFO: avval eng eski partiya sotiladi": "FIFO: сначала продаётся самая старая партия",
    "Masalan: oktyabr partiyasi": "Например: октябрьская партия", "partiyalar bo'yicha (FIFO)": "по партиям (FIFO)",
    "O'zgartirilsa qolgan barcha partiyalarga qo'llanadi": "При изменении применяется ко всем оставшимся партиям",
    "Yetkazib beruvchi o'chirilsinmi? Kirimlar tarixi saqlanadi.": "Удалить поставщика? История приходов сохранится.",
    "Mahsulotlar qoldig'i kirimdagi miqdorga kamayadi.": "Остаток товаров уменьшится на количество прихода.",
    "Ombor qoldig'i (CSV)": "Остатки склада (CSV)", "Sotuv narxida": "По цене продажи", "Tannarx bo'yicha": "По себестоимости",
    // kategoriya/brend
    "Kategoriya o'chirilsinmi?": "Удалить категорию?", "Brend o'chirilsinmi?": "Удалить бренд?", "Emoji": "Эмодзи", "Rasm": "Фото",
    "Rasm (ixtiyoriy)": "Фото (необязательно)", "Rasm tanlang": "Выберите фото", "Turi": "Тип",
    // promo, rassilka
    "Yangi promo-kod": "Новый промокод", "Kod": "Код", "Qiymat": "Значение", "Minimal buyurtma, so'm": "Мин. заказ, сум",
    "Maks. chegirma, so'm": "Макс. скидка, сум", "Umumiy limit": "Общий лимит", "Har bir mijozga": "На каждого клиента",
    "Faqat birinchi buyurtma uchun": "Только для первого заказа", "Boshlanish": "Начало", "Tugash": "Окончание", "Ishlatilgan": "Использовано",
    "Shartlar": "Условия", "0 — cheklovsiz": "0 — без ограничений", "Hali yo'q": "Пока нет",
    "Hali promo-kod yo'q. «Yangi promo-kod» tugmasini bosing.": "Промокодов пока нет. Нажмите «Новый промокод».",
    "Mijoz kodni rasmiylashtirishda kiritadi. Shartlar avtomatik tekshiriladi.": "Клиент вводит код при оформлении. Условия проверяются автоматически.",
    "Matn kiriting": "Введите текст", "Tugmalar (havola)": "Кнопки (ссылка)", "Havola tugmasi": "Кнопка-ссылка", "Tugma matni": "Текст кнопки",
    "Havola manzili (https://...)": "Адрес ссылки (https://...)", "«🛍 Katalogni ochish» tugmasini qo'shish": "Добавить кнопку «🛍 Открыть каталог»",
    "Avval o'zimga test": "Сначала тест себе", "Hammaga yuborish": "Отправить всем", "Qabul qiluvchilar": "Получатели",
    "Kursiv": "Курсив", "Qalin": "Жирный", "Tagiga chizilgan": "Подчёркнутый",
    // sozlamalar
    "Brend (white-label)": "Бренд (white-label)", "Do'kon nomi": "Название магазина", "Shior": "Слоган", "Asosiy rang": "Основной цвет",
    "Logo (to'liq)": "Логотип (полный)", "Belgi (kichik logo / ikonka)": "Значок (малый логотип / иконка)",
    "Salomlashuv banneri (/start, 2:1, to'q fon)": "Приветственный баннер (/start, 2:1, тёмный фон)", "Buyurtma prefiksi": "Префикс заказа",
    "Do'kon haqida (uz)": "О магазине (uz)", "Do'kon haqida (ru)": "О магазине (ru)", "Telegram kanal": "Telegram-канал", "Instagram": "Instagram",
    "Do'kon va olib ketish": "Магазин и самовывоз", "Google Maps havolasi": "Ссылка Google Maps", "Kenglik (lat)": "Широта (lat)",
    "Uzunlik (lng)": "Долгота (lng)", "Savdo qoidalari": "Правила продаж", "Qaytarish muddati, kun": "Срок возврата, дней",
    "0 — qaytarish o'chirilgan": "0 — возврат отключён", "Buyurtma qabul qilish": "Приём заказов",
    "Qabul qilinadi (ish vaqti jadval bo'yicha)": "Принимаются (по графику работы)", "Operatorlar ish vaqti": "Часы работы операторов",
    "Dam olish": "Выходной", "Dushanbani hamma kunlarga": "Понедельник — на все дни", "Karta raqami": "Номер карты", "Karta egasi": "Владелец карты",
    "Bank / karta turi": "Банк / тип карты", "Karta raqamini kiriting": "Введите номер карты", "Kartaga o'tkazma bilan to'lovni yoqish": "Включить оплату переводом на карту",
    "Yetkazish narxini mijoz o'zi to'laydi (BTS / taksi)": "Доставку оплачивает клиент сам (BTS / такси)",
    "Yoqilganda buyurtmaga yetkazish narxi qo'shilmaydi; mijozga «BTS/taksi — olganda o'zingiz to'laysiz» deb ko'rsatiladi. Hududlar faqat muddat uchun qoladi.":
      "При включении стоимость доставки не добавляется к заказу; клиенту показывается «BTS/такси — оплата при получении». Регионы остаются только для сроков.",
    "Jonli buyurtma kuzatuvchisi (beta)": "Живой трекер заказа (бета)", "Sozlamalarni saqlash": "Сохранить настройки",
    "Saqlandi — bot va Mini App'da yangilandi": "Сохранено — обновлено в боте и Mini App", "Saqlandi": "Сохранено", "Saqlanmadi": "Не сохранено",
    "Saqlangach bot va Mini App darhol yangi sozlamalar bilan ishlaydi.": "После сохранения бот и Mini App сразу работают с новыми настройками.",
    "Nom, logo va rang bot xabarlari, Mini App va shu panelda darhol almashadi. Bot nomi va avatarini @BotFather'da o'zgartiring.":
      "Название, логотип и цвет сразу меняются в сообщениях бота, Mini App и этой панели. Имя и аватар бота меняйте в @BotFather.",
    "Logo (ixtiyoriy, PNG shaffof fon bilan)": "Логотип (необязательно, PNG с прозрачным фоном)", "Kafolat kartasida mijozga ko'rinadi": "Виден клиенту в гарантийном талоне",
    // hududlar
    "Hudud (uz / ru)": "Регион (uz / ru)", "Hudud nomi": "Название региона", "Hudud o'chirilsinmi?": "Удалить регион?", "Muddat": "Срок",
    "Muddat, kun": "Срок, дней", "Bepul (dan)": "Бесплатно (от)", "Yetkazish narxlari va muddatlari": "Цены и сроки доставки",
    // matnlar
    "Har bir xabarni o'zbek va rus tilida tahrirlang.": "Редактируйте каждое сообщение на узбекском и русском.", "Asl matnga qaytarilsinmi?": "Вернуть исходный текст?",
    "Asl holiga": "Сбросить", "Matn ichidan qidirish": "Поиск по тексту", "o'zgartirilgan": "изменено", "Asosiy": "Основное",
    // xodimlar
    "Jamoa": "Команда", "Menejer": "Менеджер", "Menejer paneli": "Панель менеджера", "Menejer — to'liq boshqaruv": "Менеджер — полное управление",
    "Xodim — buyurtmalarni yig'adi va yetkazadi": "Сотрудник — собирает и доставляет заказы", "Xodim yoki menejer qo'shish": "Добавить сотрудника или менеджера",
    "Telegram ID yoki @username": "Telegram ID или @username", "Bosh admin (.env)": "Главный админ (.env)", "Qo'shilgan": "Добавлен",
    "Bu odamdan huquq olib tashlansinmi?": "Забрать права у этого человека?", "Qo'shildi va unga xabar yuborildi": "Добавлен, ему отправлено сообщение",
    "Qo'shildi": "Добавлено", "O'chirildi": "Удалено", "Olib tashlandi": "Убрано", "Olib tashlash": "Убрать",
    // asboblar
    "Sotuvlar hisoboti (Excel / CSV)": "Отчёт о продажах (Excel / CSV)", "Zaxira nusxa": "Резервная копия", "Zaxira nusxani yuklab olish": "Скачать резервную копию",
    "Barcha variantlar: SKU, narx, tannarx, qoldiq va qoldiq qiymati.": "Все варианты: SKU, цена, себестоимость, остаток и его стоимость.",
    // umumiy
    "Yuklanmoqda": "Загрузка", "Qayta urinish": "Повторить", "Hech narsa topilmadi": "Ничего не найдено", "Topilmadi": "Не найдено",
    "Qidiruvni aniqlashtiring": "Уточните поиск", "O'zgarish yo'q": "Без изменений", "Rejim o'zgartirildi": "Режим изменён",
    "Saqlandi, mijozga xabar yuborildi": "Сохранено, клиенту отправлено сообщение", "Telegramda botni oching": "Откройте бота в Telegram",
    "Botni ochish": "Открыть бота", "Kelgan havola orqali panelga kirasiz (havola 15 daqiqa amal qiladi)": "Войдите в панель по полученной ссылке (действует 15 минут)",
    "bo'sh — uz bilan bir xil": "пусто — как uz", "ru (ixtiyoriy)": "ru (необязательно)", "umumiy": "общее", "xaritada": "на карте",
    "Ha": "Да", "Yo'q": "Нет", "OK": "OK", "Bekor qilindi": "Отменено", "Nusxalandi": "Скопировано",
    // ishga tushirish ro'yxati, holat
    "Telefon va do'kon manzilini kiriting": "Укажите телефон и адрес магазина",
    "Yetkazish narxlari va muddatlarini tekshiring": "Проверьте цены и сроки доставки",
    "Birinchi mahsulotingizni qo'shing": "Добавьте первый товар", "Demo mahsulotlarni o'chiring": "Удалите демо-товары",
    "Buyurtmalarni qabul qiladigan xodim qo'shing": "Добавьте сотрудника для приёма заказов",
    "Karta orqali to'lovni sozlang (ixtiyoriy)": "Настройте оплату картой (необязательно)", "Tekshirdim": "Проверено", "Kerak emas": "Не нужно",
    "Buyurtma qabul qilinmoqda": "Заказы принимаются", "Buyurtma to'xtatilgan": "Приём заказов остановлен", "qabul qilinmoqda": "принимаются",
    "to'xtatilgan": "остановлено", "Buyurtma qabul qilinmoqda · ish vaqtidan tashqari": "Заказы принимаются · вне рабочего времени",
    "Narx": "Цена", "Variantlar soni": "Вариантов", "\"Oz qoldi\" chegarasi, dona": "Порог «мало осталось», шт",
    "Buyurtmalar 24/7 qabul qilinadi; ish vaqti — operatorlar javob beradigan vaqt (mijozga ko'rsatiladi). Hozir":
      "Заказы принимаются 24/7; рабочее время — когда отвечают операторы (видно клиенту). Сейчас",
    "Olib ketish buyurtmasi tayyor bo'lganda mijozga shu joy Telegram lokatsiyasi sifatida yuboriladi. Koordinata bo'sh bo'lsa havoladan aniqlanadi.":
      "Когда заказ на самовывоз готов, клиенту отправляется эта точка как локация Telegram. Если координаты пусты — берутся из ссылки.",
    "Mijoz rasmiylashtirishda hududni tanlaydi — yetkazish narxi va muddati shunga qarab hisoblanadi. «Bepul» — buyurtma shu summadan oshsa yetkazish bepul.":
      "Клиент выбирает регион при оформлении — от него зависят цена и срок доставки. «Бесплатно» — доставка бесплатна, если заказ больше этой суммы.",
    "Birinchi rasm — asosiy. Rang tanlangan rasm shu rangdagi variant tanlanganda ko'rsatiladi.":
      "Первое фото — главное. Фото с выбранным цветом показывается при выборе варианта этого цвета.",
    // server xatolari
    "Bot ulanmagan": "Бот не подключён", "Brend topilmadi": "Бренд не найден", "Bunday brend allaqachon bor": "Такой бренд уже есть",
    "Bunday kod allaqachon bor": "Такой код уже есть", "Bu buyurtmani bekor qilib bo'lmaydi": "Этот заказ нельзя отменить",
    "Chegirma qiymatini kiriting": "Введите размер скидки", "Fayl juda katta (maks. 10 MB)": "Файл слишком большой (макс. 10 МБ)",
    "Fayl juda katta (maks. 5 MB)": "Файл слишком большой (макс. 5 МБ)", "Fayl topilmadi": "Файл не найден", "Foiz 1–100 oralig'ida bo'lsin": "Процент должен быть от 1 до 100",
    "Holat allaqachon o'zgargan. Sahifani yangilang.": "Статус уже изменён. Обновите страницу.", "Hudud topilmadi": "Регион не найден",
    "Kamida bitta mahsulot qo'shing": "Добавьте хотя бы один товар", "Kategoriya topilmadi": "Категория не найдена", "Kategoriyani tanlang": "Выберите категорию",
    "Matn yoki rasm kerak": "Нужен текст или фото", "Murojaat topilmadi": "Обращение не найдено", "Narx(lar)ni kiriting": "Введите цену(ы)",
    "O'zingizni olib tashlay olmaysiz": "Нельзя удалить самого себя", "Rassilka hali davom etmoqda": "Рассылка ещё идёт", "Rolni tanlang": "Выберите роль",
    "Variant topilmadi": "Вариант не найден", "Xabar bo'sh": "Сообщение пустое",
    "Rasmni o'qib bo'lmadi. JPG, PNG yoki WebP yuklang.": "Не удалось прочитать фото. Загрузите JPG, PNG или WebP.",
    "Havola eskirgan yoki noto'g'ri. Botdan yangi havola oling.": "Ссылка устарела или неверна. Получите новую ссылку в боте.",
    "Kirish huquqi yo'q. Botda «🖥 Do'kon paneli» tugmasini bosing.": "Нет доступа. Нажмите в боте кнопку «🖥 Панель магазина».",
    "Foydalanuvchi topilmadi. U avval botga /start bosishi kerak yoki Telegram ID kiriting.": "Пользователь не найден. Он должен нажать /start в боте, или введите Telegram ID.",
    "Bu buyurtmani naqdga o'tkazib bo'lmaydi (to'langan yoki yopilgan)": "Этот заказ нельзя перевести на наличные (оплачен или закрыт)",
    "Yetkazib berish yoki olib ketishdan kamida bittasi yoqilgan bo'lishi kerak": "Должна быть включена доставка или самовывоз",
  };

  // dinamik matnlar ("12 ta" va h.k.)
  const RULES = [
    [/^(\d+) ta yakunlangan buyurtma$/, "$1 завершённых заказов"], [/^(\d+) dona sotildi$/, "продано: $1 шт"],
    [/^(\d+) \/ (\d+) bajarildi$/, "выполнено $1 / $2"], [/^Buyurtmalar \((\d+) faol\)$/, "Заказы ($1 активных)"],
    [/^(\d+) yangi · (\d+) faol$/, "$1 новых · $2 активных"], [/^marja /, "маржа "], [/^Demo mahsulotlarni o'chirish \((\d+)\)$/, "Удалить демо-товары ($1)"], [/ · tannarx /, " · себест. "],
    [/^(\d+) ta$/, "$1 шт"], [/^(\d+) ta →$/, "$1 шт →"], [/\bso[''’]m\b/g, "сум"],
  ];
  const SPLIT = /^([\s\p{Extended_Pictographic}️‍＋+✓✕↩↺⬇⬆➕✏✍⏳☰·—–-]*)(.*?)([\s:*…→.]*)$/su;

  function tr(text) {
    const s = text.trim();
    if (!s || !/[a-zA-Z']/.test(s)) return null;
    if (RU[s]) return text.replace(s, RU[s]);
    const m = s.match(SPLIT);
    if (m && m[2] && RU[m[2]]) return text.replace(s, m[1] + RU[m[2]] + m[3]);
    if (!m) return null;
    let out = m[2], hit = false;
    for (const [re, to] of RULES) { const nx = out.replace(re, to); if (nx !== out) { out = nx; hit = true; } }
    return hit ? text.replace(s, m[1] + out + m[3]) : null;
  }

  const ATTRS = ["placeholder", "title", "aria-label"];
  function walk(root) {
    if (root.nodeType === 3) { const v = tr(root.nodeValue); if (v !== null && v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType !== 1 || root.closest && root.closest("textarea,[contenteditable],.no-tr")) return;
    for (const a of ATTRS) if (root.hasAttribute && root.hasAttribute(a)) { const o = root.getAttribute(a), v = tr(o); if (v && v !== o) root.setAttribute(a, v); }
    if (root.tagName === "INPUT" && /^(button|submit)$/.test(root.type)) { const v = tr(root.value); if (v && v !== root.value) root.value = v; }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) {
        const p = n.parentElement;
        if (p && (p.closest("textarea,[contenteditable],.no-tr,script,style"))) continue;
        const v = tr(n.nodeValue); if (v !== null && v !== n.nodeValue) n.nodeValue = v;
      } else {
        for (const a of ATTRS) if (n.hasAttribute(a)) { const o = n.getAttribute(a), v = tr(o); if (v && v !== o) n.setAttribute(a, v); }
      }
    }
  }

  let lang = "uz";
  try { lang = localStorage.getItem("adm_lang") || "uz"; } catch (e) { /* xotira yo'q */ }
  window.ADMIN_LANG = lang;
  window.admT = (s) => (lang === "ru" ? (tr(String(s)) || s) : s);

  function start() {
    // UZ / RU tugmasi (yuqori panelda)
    const bar = document.querySelector(".topbar");
    if (bar && !document.getElementById("lang-sw")) {
      const sw = document.createElement("div");
      sw.id = "lang-sw"; sw.className = "lang-sw no-tr";
      sw.innerHTML = '<button data-l="uz">UZ</button><button data-l="ru">RU</button>';
      sw.querySelector(`[data-l="${lang}"]`).classList.add("on");
      sw.onclick = (e) => {
        const l = e.target.dataset && e.target.dataset.l;
        if (!l || l === lang) return;
        try { localStorage.setItem("adm_lang", l); } catch (err) { /* xotira yo'q */ }
        location.reload();
      };
      bar.insertBefore(sw, document.getElementById("status-chip"));
    }
    if (lang !== "ru") return;
    document.documentElement.lang = "ru";
    walk(document.body);
    new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "characterData") { walk(m.target); continue; }
        if (m.type === "attributes") { walk(m.target); continue; }
        m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
