(function () {
   document.querySelectorAll('[data-notebook-book]').forEach(function (book) {
      var pages = Array.prototype.slice.call(book.querySelectorAll('[data-notebook-page]'));
      var controls = book.querySelector('[data-notebook-controls]');
      var status = book.querySelector('[data-notebook-status]');
      if (pages.length < 2 || !controls || !status) return;

      var current = 0;
      function showPage(index) {
         current = (index + pages.length) % pages.length;
         pages.forEach(function (page, pageIndex) {
            page.hidden = pageIndex !== current;
         });
         status.textContent = 'Category ' + (current + 1) + ' of ' + pages.length;
      }

      controls.hidden = false;
      controls.addEventListener('click', function (event) {
         var button = event.target.closest('[data-notebook-step]');
         if (!button) return;
         showPage(current + Number(button.getAttribute('data-notebook-step')));
      });
      showPage(0);
   });
}());
