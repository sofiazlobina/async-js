// Имитация запроса к API с задержкой 2 секунды
function fetchData(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Имитация разных ответов в зависимости от URL
      if (url.includes('error')) {
        reject(new Error('Ошибка сети: ресурс не найден'));
      } else if (url === '/users') {
        resolve([
          { id: 1, name: 'Алексей', role: 'Admin' },
          { id: 2, name: 'Мария', role: 'User' }
        ]);
      } else if (url.startsWith('/users/')) {
        resolve({ id: 1, name: 'Алексей', email: 'alex@example.com', status: 'active' });
      } else {
        resolve({ data: 'ok' });
      }
    }, 2000);
  });
}

// Цепочка вызовов
fetchData('/users')
  .then(users => {
    console.log('Получен список пользователей:', users);
    // Берём ID первого пользователя для следующего запроса
    const firstUserId = users[0].id;
    return fetchData(`/users/${firstUserId}`);
  })
  .then(userDetails => {
    console.log('Информация о первом пользователе:', userDetails);
  })
  .catch(error => {
    // Обработка ошибок на любом этапе цепочки
    console.error('Ошибка при работе с данными:', error.message);
  });