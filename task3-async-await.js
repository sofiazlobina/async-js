// Вспомогательная функция задержки
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Асинхронная функция получения данных
async function getUserFlow() {
  try {
    console.log(' Запрос списка пользователей...');
    const users = await fetchData('/users');
    console.log('Список получен:', users);

    // Искусственная задержка между запросами
    console.log('Пауза 1 секунда...');
    await delay(1000);

    const firstUser = users[0];
    console.log(`Запрос деталей для пользователя "${firstUser.name}"...`);
    const details = await fetchData(`/users/${firstUser.id}`);
    console.log('Детали получены:', details);

  } catch (error) {
    // Централизованная обработка ошибок
    console.error('Сбой в async/await цепочке:', error.message);
  }
}

// Запуск
getUserFlow();