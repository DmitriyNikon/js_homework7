// DZ 10.1 Парочка

const arr = [
  {
    userName: 'Test',
    lastName: 'Test',
    email: 'test.test@gmail.com'
  },
  {
    userName: 'Dmitro',
    lastName: 'Porohov',
    email: 'dmitro.porohov@yahoo.com'
  },
  {
    userName: 'Andrii',
    lastName: '',
    email: 'andrii@mail.ru'
  }
];

// 1 або 2 слова (латиниця/цифри) до @, розділені крапкою за потреби
// Дозволені лише gmail.com та yahoo.com
const trustedEmailRegex = /^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)?@(gmail\.com|yahoo\.com)$/;

const trustedEmails = arr
  .map(user => user.email)
  .filter(email => trustedEmailRegex.test(email));

console.log(trustedEmails);
// ['test.test@gmail.com', 'dmitro.porohov@yahoo.com']
