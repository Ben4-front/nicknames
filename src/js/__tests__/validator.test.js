import Validator from '../validator.js';

describe('Validator', () => {
  describe('validateUsername - valid cases', () => {
    const validUsernames = [
      'user',
      'user-name',
      'user_name',
      'user123name',
      'User-1_Name',
      'u1s2e3r',
      'username',
      'u-s-e-r',
    ];

    test.each(validUsernames)('should return true for valid username: %s', (username) => {
      expect(Validator.validateUsername(username)).toBe(true);
    });
  });

  describe('validateUsername - invalid cases', () => {
    const invalidUsernames = [
      // Начинается с недопустимого символа
      ['1user', 'starts with a digit'],
      ['-user', 'starts with a hyphen'],
      ['_user', 'starts with an underscore'],
      // Заканчивается недопустимым символом
      ['user1', 'ends with a digit'],
      ['user-', 'ends with a hyphen'],
      ['user_', 'ends with an underscore'],
      // Содержит более трех цифр подряд
      ['user-1234-name', 'contains more than 3 consecutive digits'],
      ['user12345name', 'contains more than 3 consecutive digits'],
      // Содержит недопустимые символы
      ['us er', 'contains a space'],
      ['юзер', 'contains cyrillic characters'],
      ['user@name', 'contains special characters'],
      // Комбинация невалидных правил
      ['1234user', 'starts with digit and has >3 consecutive digits'],
      ['_user1234', 'starts with underscore and has >3 consecutive digits at the end'],
    ];

    test.each(invalidUsernames)('should return false for invalid username: %s (%s)', (username) => {
      expect(Validator.validateUsername(username)).toBe(false);
    });
  });
});