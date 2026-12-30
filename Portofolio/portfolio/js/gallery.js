/* gallery.js
   Logika panel foto yang terbuka ke bawah saat proyek atau pengalaman diklik.
   Data fotonya ada di data.js, jadi file ini jarang perlu diubah. */

   (function () {
    var triggers = document.querySelectorAll('[data-gallery]');
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  
    function drop(key) {
      return document.getElementById('drop-' + key);
    }
  
    // Membuat isi panel (keterangan, tombol Tutup, dan foto) saat pertama kali dibuka
    function build(key) {
      var inner = drop(key).firstElementChild;
      var g = G[key];
      if (!g || inner.dataset.ready) return;
      inner.dataset.ready = '1';
  
      var panel = document.createElement('div');
      panel.className = 'panel';
  
      var head = document.createElement('div');
      head.className = 'panel-head';
      var p = document.createElement('p');
      p.textContent = g.desc;
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'pill';
      close.textContent = 'Tutup';
      close.onclick = function () { toggle(key, false); };
      head.append(p, close);
  
      var shots = document.createElement('div');
      shots.className = 'shots';
      g.items.forEach(function (it) {
        var fig = document.createElement('figure');
        var a = document.createElement('a');
        var im = document.createElement('img');
        var cap = document.createElement('figcaption');
  
        a.href = it[0];
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('aria-label', 'Buka ' + it[1] + ' ukuran penuh');
  
        im.loading = 'lazy';
        im.alt = it[1];
        im.src = it[0];
        // Kalau file foto belum ada, tampilkan kotak putus-putus berisi nama filenya
        im.onerror = function () {
          var miss = document.createElement('div');
          miss.className = 'miss';
          miss.textContent = 'Foto belum ditambahkan. Simpan sebagai ' + it[0];
          a.replaceWith(miss);
        };
  
        a.appendChild(im);
        cap.textContent = it[1];
        fig.append(a, cap);
        shots.appendChild(fig);
      });
  
      panel.append(head, shots);
      inner.appendChild(panel);
    }
  
    // Di grid proyek, panel dipindah ke bawah baris kartu yang diklik.
    // Pada daftar pengalaman, panel sudah berada tepat di bawah barisnya.
    function placeDrop(key) {
      var d = drop(key);
      var grid = d.parentElement;
      var trigger = document.querySelector('[data-gallery="' + key + '"]');
      if (!grid.classList.contains('grid') || !trigger || trigger.parentElement !== grid) return;
  
      var top = trigger.offsetTop;
      var last = trigger;
      [].forEach.call(grid.children, function (c) {
        if (c.classList.contains('card') && c.offsetTop === top) last = c;
      });
      last.after(d);
    }
  
    // Panel yang tertutup disimpan di akhir grid supaya tidak memotong baris kartu
    function park(d) {
      var grid = d.parentElement;
      if (grid.classList.contains('grid')) grid.appendChild(d);
    }
  
    // Buka atau tutup satu panel
    function toggle(key, on) {
      var d = drop(key);
      if (!d) return;
      if (on) {
        build(key);
        placeDrop(key);
        void d.offsetHeight; // paksa browser menghitung ulang supaya animasi tetap jalan
      }
      d.classList.toggle('open', on);
      d.firstElementChild.inert = !on;
      triggers.forEach(function (el) {
        if (el.dataset.gallery !== key) return;
        el.setAttribute('aria-expanded', on ? 'true' : 'false');
        el.classList.toggle('is-open', on);
      });
      if (on) {
        setTimeout(function () {
          d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        }, 350);
      } else {
        setTimeout(function () {
          if (!d.classList.contains('open')) park(d);
        }, 480);
      }
    }
  
    // Pasang klik dan keyboard (Enter atau Spasi) di setiap proyek dan pengalaman
    triggers.forEach(function (el) {
      var key = el.dataset.gallery;
      if (!drop(key) || !G[key]) {
        console.warn('Galeri "' + key + '" belum lengkap: cek id="drop-' + key + '" di index.html dan kunci "' + key + '" di data.js');
        return;
      }
      drop(key).firstElementChild.inert = true;
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
      el.setAttribute('aria-expanded', 'false');
      el.setAttribute('aria-controls', 'drop-' + key);
  
      function act() {
        var on = !drop(key).classList.contains('open');
        Object.keys(G).forEach(function (k) {
          if (k !== key && drop(k)) toggle(k, false);
        });
        toggle(key, on);
      }
      el.addEventListener('click', act);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          act();
        }
      });
    });
  
    // Kalau lebar layar berubah, letakkan ulang panel yang sedang terbuka
    window.addEventListener('resize', function () {
      var open = document.querySelector('.drop.open');
      if (open) placeDrop(open.id.replace('drop-', ''));
    });
  })();