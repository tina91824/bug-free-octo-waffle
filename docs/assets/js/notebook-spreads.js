(function () {
   document.querySelectorAll('[data-youtube-url]').forEach(function (card) {
      var rawUrl = (card.getAttribute('data-youtube-url') || '').trim();
      var link = card.querySelector('[data-song-thumbnail]');
      var image = card.querySelector('[data-song-thumbnail-image]');
      var title = card.querySelector('h3');
      if (!rawUrl || !link || !image || !title) return;

      var videoId = '';
      try {
         var url = new URL(rawUrl);
         var host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
         if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
         if (host === 'youtu.be') {
            videoId = url.pathname.split('/').filter(Boolean)[0] || '';
         } else if (host === 'youtube.com') {
            if (url.pathname === '/watch') videoId = url.searchParams.get('v') || '';
            else if (/^\/(embed|shorts)\//.test(url.pathname)) videoId = url.pathname.split('/')[2] || '';
         }
      } catch (error) {
         return;
      }

      if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return;
      link.href = rawUrl;
      link.setAttribute('aria-label', 'Watch ' + title.textContent.trim() + ' on YouTube (opens in a new tab)');
      image.alt = 'Thumbnail for ' + title.textContent.trim();
      image.addEventListener('error', function () {
         link.hidden = true;
         image.removeAttribute('src');
      }, { once: true });
      image.src = 'https://img.youtube.com/vi/' + videoId + '/hqdefault.jpg';
      link.hidden = false;
   });

   document.querySelectorAll('[data-notebook-book]').forEach(function (book) {
      var spreadsContainer = book.querySelector('[data-notebook-spreads]');
      var source = book.parentElement.querySelector('[data-notebook-source]');
      var controls = book.querySelector('[data-notebook-controls]');
      var status = book.querySelector('[data-notebook-status]');
      if (!spreadsContainer || !source || !controls || !status) return;

      var template = spreadsContainer.querySelector('[data-notebook-page]');
      var sourceItems = Array.prototype.slice.call(source.querySelectorAll('[data-notebook-entry]'));
      if (!template) return;

      sourceItems.sort(function (a, b) {
         return (b.getAttribute('data-published') || '').localeCompare(a.getAttribute('data-published') || '');
      });

      var pages = [];
      var totalSpreads = Math.max(1, Math.ceil(sourceItems.length / 4));

      for (var spreadIndex = 0; spreadIndex < totalSpreads; spreadIndex += 1) {
         var spread = template.cloneNode(true);
         var leafKickers = spread.querySelectorAll('[data-notebook-kicker]');
         var leafLists = spread.querySelectorAll('[data-notebook-list]');
         var notebookImage = spread.querySelector('img');
         if (notebookImage) {
            notebookImage.removeAttribute('loading');
            notebookImage.classList.add('is-loaded');
         }
         spread.setAttribute('aria-label', 'Journal spread ' + (spreadIndex + 1));
         spread.hidden = spreadIndex !== 0;

         leafKickers[0].textContent = spreadIndex === 0 ? 'Recently written' : 'Past articles';
         leafKickers[0].removeAttribute('aria-hidden');
         leafKickers[1].textContent = spreadIndex === 0 ? '' : 'Past articles · continued';
         if (spreadIndex === 0) leafKickers[1].setAttribute('aria-hidden', 'true');
         else leafKickers[1].removeAttribute('aria-hidden');

         leafLists.forEach(function (list, leafIndex) {
            while (list.firstChild) list.removeChild(list.firstChild);
            list.setAttribute('aria-label', leafIndex === 0 ? 'Articles on the left page' : 'Articles on the right page');

            for (var slot = 0; slot < 2; slot += 1) {
               var itemIndex = spreadIndex * 4 + leafIndex * 2 + slot;
               var sourceItem = sourceItems[itemIndex];
               if (!sourceItem) continue;

               var sourceLink = sourceItem.querySelector('a');
               var sourceTime = sourceItem.querySelector('time');
               if (!sourceLink || !sourceTime) continue;

               var entry = document.createElement('li');
               var number = document.createElement('span');
               var copy = document.createElement('div');
               var link = document.createElement('a');
               var time = sourceTime.cloneNode(true);
               number.setAttribute('aria-hidden', 'true');
               number.textContent = String((leafIndex * 2) + slot + 1).padStart(2, '0');
               copy.className = 'notebook-entry-copy';
               link.href = sourceLink.getAttribute('href');
               link.textContent = sourceLink.textContent;
               entry.appendChild(number);
               copy.appendChild(link);
               copy.appendChild(time);
               entry.appendChild(copy);
               list.appendChild(entry);
            }
         });

         if (sourceItems.length === 0) {
            var empty = document.createElement('li');
            empty.className = 'notebook-empty';
            empty.textContent = 'No articles yet.';
            leafLists[0].appendChild(empty);
         }

         pages.push(spread);
      }

      while (spreadsContainer.firstChild) spreadsContainer.removeChild(spreadsContainer.firstChild);
      pages.forEach(function (page) {
         spreadsContainer.appendChild(page);
      });

      var current = 0;
      function showPage(index) {
         current = Math.max(0, Math.min(index, pages.length - 1));
         pages.forEach(function (page, pageIndex) {
            page.hidden = pageIndex !== current;
         });
         status.textContent = 'Spread ' + (current + 1) + ' of ' + pages.length;
         controls.querySelector('[data-notebook-step="-1"]').disabled = current === 0;
         controls.querySelector('[data-notebook-step="1"]').disabled = current === pages.length - 1;
      }

      source.hidden = true;
      controls.hidden = pages.length < 2;
      controls.addEventListener('click', function (event) {
         var button = event.target.closest('[data-notebook-step]');
         if (!button || button.disabled) return;
         showPage(current + Number(button.getAttribute('data-notebook-step')));
      });
      showPage(0);
   });
}());
