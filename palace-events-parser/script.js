const events = document.querySelectorAll('.ai1ec-event');

console.log(`Найдено мероприятий: ${events.length}`);

events.forEach((event, index) => {
  console.log(`\n=== МЕРОПРИЯТИЕ ${index + 1} ===`);
  console.log('ДАТА:', event.querySelector('.ai1ec-event-time')?.innerText);
  console.log('НАЗВАНИЕ:', event.querySelector('.ai1ec-event-title')?.innerText);
  
  // Поиск ссылки (билеты или подробнее)
  const buyLink = event.querySelector('.ai1ec-btn-primary')?.href;
  const moreLink = Array.from(event.querySelectorAll('a')).find(a => a.innerText.includes('Подробнее'))?.href;
  console.log('ССЫЛКА НА БИЛЕТЫ:', buyLink || 'нет');
  console.log('ССЫЛКА ПОДРОБНЕЕ:', moreLink || 'нет');
  
  console.log('ПРОГРАММА:', event.querySelector('.ai1ec-event-description')?.innerText);
  console.log('---');
});