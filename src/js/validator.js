export default class Validator {
  static validateUsername(username) {
    // Правило 1: Допустимы только латинские буквы, тире, подчёркивания и цифры.
    // Проверяем, что нет никаких других символов.
    const allowedCharsRegex = /^[a-zA-Z0-9_-]+$/;
    if (!allowedCharsRegex.test(username)) {
      return false;
    }

    // Правило 2: Имя не должно содержать подряд более трёх цифр.
    const consecutiveDigitsRegex = /\d{4,}/;
    if (consecutiveDigitsRegex.test(username)) {
      return false;
    }

    // Правило 3: Имя не должно начинаться и заканчиваться цифрами,
    // символами подчёркивания или тире.
    const startEndRegex = /^[\d_-]|[\d_-]$/;
    if (startEndRegex.test(username)) {
      return false;
    }

    // Если все проверки пройдены, имя пользователя валидно.
    return true;
  }
}