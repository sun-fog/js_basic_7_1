// Обработчик события загрузки DOM-дерева страницы
document.addEventListener('DOMContentLoaded', function() {
  // Находим кнопку текущего меню
  const valueElement = document.querySelector('.dropdown__value');
  // Находим выпадающий список меню
  const listElement = document.querySelector('.dropdown__list');
  // Находим отдельные пункты выпадающего списка меню
  const itemElements = document.querySelectorAll('.dropdown__item');
  // Навешиваем обработчик события клика по кнопке текущего меню
  valueElement.addEventListener('click', function(event) {
    // Переключаем класс для отображения/скрытия выпадающего списка меню
    listElement.classList.toggle('dropdown__list_active');
  });
  // Перебираем все отдельные пункты выпадающего списка меню
  itemElements.forEach(item => {
    // Навешиваем на каждый пункт меню из выпадающего списка обработчик события клика по пункту меню
    item.addEventListener('click', function(event) {
      // Отменяем действия браузера по умолчанию - запрещаем переход по ссылке
      event.preventDefault();
      // Получаем текст выбранного пункта меню в выпадающем списке и убираем лишние пробелы
      const selectedText = this.textContent.trim();      
      // Обновляем текст кнопки текущего меню
      valueElement.textContent = selectedText;
      // Скрываем выпадающее меню после выбора нужного пункта
      listElement.classList.remove('dropdown__list_active');
    });
  });
});
