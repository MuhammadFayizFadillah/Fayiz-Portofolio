/* data.js
   Daftar foto untuk panel pop down. Cukup edit file ini kalau mau menambah,
   menghapus, atau mengganti nama foto dan keterangannya.

   Format satu foto: ['img/nama-file.jpg', 'Keterangan foto']
   Nama kunci (crisis, astik, rri, ctbc) harus sama dengan data-gallery di index.html
   dan id="drop-..." di bawah blok yang diklik. */

var G = {
  crisis: {
    desc: 'Web pengaduan masyarakat untuk pelaporan cepat dan penanganan insiden.',
    items: [
      ['img/crisis-center.jpg', 'Tangkapan layar 1'],
      ['img/crisis-center-2.jpg', 'Tangkapan layar 2'],
      ['img/crisis-center-3.jpg', 'Tangkapan layar 3']
    ]
  },  
  commerce: {
    desc:  'Design UI UX.',
    items: [
      ['img/quick-commerce.jpg', 'Tampilan login'],
      ['img/quick-commerce-2.jpg', 'Tampilan update barang'],
      ['img/quick-commerce-3.jpg', 'Tampilan stok barang'],
      ['img/quick-commerce-4.jpg', 'Tampilan pembayaran']
    ]
  },
  astik: {
    desc: 'Sudin Kominfotik, 2025. Dokumentasi kegiatan magang.',
    items: [
      ['img/astik-1.jpeg', 'Dokumentasi 1'],
      ['img/astik-2.jpeg', 'Dokumentasi 2'],
      ['img/astik-3.jpeg', 'Dokumentasi 3']
    ]
  },
  rri: {
    desc: 'Tim Perencanaan dan Monev Teknologi dan Media Baru, 2025. Dokumentasi kegiatan magang.',
    items: [
      ['img/rri-1.jpeg', 'Dokumentasi 1'],
      ['img/rri-2.jpeg', 'Dokumentasi 2']
    ]
  },
  ctbc: {
    desc: 'Telemarketing, 2021.',
    items: [
      ['img/ctbc-1.jpg', 'Dokumentasi 1'],
      ['img/ctbc-2.jpg', 'Dokumentasi 2']
    ]
  }
};
