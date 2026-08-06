/**
 * ЄДИНИЙ ФАЙЛ НАЛАШТУВАНЬ ІНТЕРФЕЙСУ.
 *
 * Щоб підключити інтерфейс до іншої таблиці/бота —
 * достатньо замінити API_URL на адресу нового Apps Script.
 * Більше нічого міняти не треба.
 */

var APP_CONFIG = {

  // Адреса веб-додатка Apps Script.
  // Береться в таблиці: меню «ОСББ» → «Показати адресу API».
  // Виглядає так: https://script.google.com/macros/s/AKfy..../exec
  API_URL: 'https://script.google.com/macros/s/AKfycbyiQhTcX7Mm59b84Eldal_suZs1h5vEky-mqB6PCjdaLAei6uyipd1vgLscEHP-fUllCw/exec',

  // Назва будинку у шапці
  HOUSE_NAME: 'ОСББ Рибалка 47Б',

  // Мова за замовчуванням: 'uk' або 'ru'
  DEFAULT_LANG: 'uk',

  CURRENCY: 'грн'
};
