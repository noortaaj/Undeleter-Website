// Indonesian ("kamu", "HP", as in the Play listing). App names match the app's values-in strings: Gambar,
// Video, Audio, Dokumen, Pulihkan, Dipulihkan, Sampah, Mendalam (tab) / Pemindaian Mendalam, Lindungi (tab),
// Lindungi file baru, Pilih yang akan dipindai, File yang diganti nama, Kunci aplikasi, File Duplikat, Mulai.
// Machine-assisted translation: a native-speaker review is advised before launch.
import { SITE } from '../lib/site';
import type { Dict } from './en';

const FREE = SITE.photoGuardDaysFree;
const PREM = SITE.photoGuardDaysPremium;

const id: Dict = {
  defaultDescription:
    'Pulihkan foto, video, audio, dan dokumen yang terhapus di Android. Tanpa root, tanpa akun, dan file kamu tidak pernah keluar dari HP.',

  ui: {
    skip: 'Langsung ke konten',
    homeAria: 'Beranda Undeleter',
    menu: 'Menu',
    mainNav: 'Navigasi utama',
    darkTheme: 'Tema gelap',
    nav: { features: 'Fitur', guides: 'Panduan', how: 'Cara kerja', faq: 'FAQ' },
    getOnPlay: 'Download di Google Play',
    install: 'Instal',
    stickyLine: 'Gratis di Google Play · Tanpa root',
    home: 'Beranda',
    learnMore: 'Selengkapnya',
    learnMoreAbout: (x: string) => ` tentang ${x}`,
    faqHeading: 'Pertanyaan umum',
    footerBlurb: 'Pulihkan foto, video, audio, dan dokumen yang terhapus di Android. Tanpa root, tanpa akun, dan file kamu tetap di HP.',
    explore: 'Jelajahi',
    about: 'Tentang',
    privacy: 'Kebijakan privasi',
    terms: 'Persyaratan layanan',
    contact: 'Kontak',
    language: 'Bahasa',
    inEnglish: '(dalam bahasa Inggris)',
    trademarks: 'Google Play adalah merek dagang Google LLC. Android adalah merek dagang Google LLC.',
    ctaHeading: 'Baru saja menghapus sesuatu? Pindai sebelum tertimpa.',
    ctaText: 'Makin cepat kamu memindai, makin besar peluangnya. Undeleter gratis diunduh dan untuk memindai, berjalan tanpa root, dan file kamu tetap di HP.',
    guideCtaHeading: 'Pindai HP kamu dengan Undeleter',
    guideCtaText: 'Gratis diunduh dan untuk memindai. Tanpa root, tanpa akun, dan file kamu tidak pernah keluar dari HP.',
    minRead: (n: number) => `${n} menit baca`,
    updated: 'Diperbarui',
    byTeam: `Oleh tim ${SITE.name}`,
    quickAnswer: 'Jawaban singkat',
    onThisPage: 'Di halaman ini',
    alsoAsk: 'Pertanyaan lain yang sering diajukan',
    relatedGuides: 'Panduan terkait',
    breadcrumb: 'Navigasi remah roti',
  },

  content: {
    trust: [
      { label: 'Tanpa root', text: 'Berjalan di Android 7 ke atas, tanpa perlu me-root HP.' },
      { label: 'Bisa offline', text: 'Pemindaian dan pemulihan berjalan di HP, bahkan tanpa internet.' },
      { label: 'Tanpa akun', text: 'Tidak perlu daftar. File kamu tidak pernah diunggah.' },
      { label: 'Lihat dulu', text: 'Lihat setiap file sebelum dipulihkan, dan pulihkan hanya yang kamu mau.' },
    ],
    how: [
      { title: 'Pindai', text: 'Pilih Gambar, Video, Audio, atau Dokumen, atau jalankan Pemindaian Mendalam untuk mencari semuanya sekaligus.' },
      { title: 'Lihat', text: 'Lihat apa yang ditemukan Undeleter. Cari, urutkan, dan filter hasilnya, lalu buka file mana pun untuk mengeceknya.' },
      { title: 'Pulihkan', text: 'Pilih file yang kamu mau dan ketuk Pulihkan. File disimpan lagi ke HP, terkumpul di Dipulihkan.' },
    ],
    fileTypes: [
      { label: 'Foto', formats: 'JPG, PNG, HEIC, WebP, dan lainnya' },
      { label: 'Video', formats: 'MP4, MOV, 3GP, MKV, dan lainnya' },
      { label: 'Audio', formats: 'Pesan suara, rekaman, dan musik' },
      { label: 'Dokumen', formats: 'PDF, Word, Excel, PowerPoint, dan file teks' },
    ],
    extras: [
      { title: 'Sampah', text: 'File yang kamu hapus di Undeleter tetap di Sampah selama 3 sampai 30 hari, sesuai pengaturanmu, sebelum hilang.' },
      { title: 'Dipulihkan', text: 'Semua yang kamu pulihkan terkumpul di satu tempat.' },
      { title: 'Kunci aplikasi', text: 'Lindungi Dipulihkan, Sampah, dan Photo Guard dengan PIN atau sidik jari.' },
      { title: 'Pembersih file besar', text: 'Lihat apa yang memenuhi penyimpanan dan hapus yang tidak kamu perlukan lagi.' },
    ],
    features: {
      'photo-recovery': {
        name: 'Pemulihan foto',
        card: 'Temukan foto yang terhapus di tempat sampah, folder aplikasi, dan tempat tersembunyi, lalu kembalikan ke galeri.',
        title: 'Memulihkan foto yang terhapus di Android tanpa root',
        description: 'Pulihkan foto yang terhapus di Android tanpa root. Undeleter mencari di tempat sampah, folder aplikasi, dan file tersembunyi, menampilkan pratinjau setiap foto, dan memulihkan yang kamu pilih.',
        h1: 'Pulihkan foto yang terhapus di Android',
        lede: 'Tidak sengaja menghapus foto? Undeleter mencari di tempat foto yang terhapus biasanya tertinggal, menunjukkan apa yang ditemukan, dan hanya memulihkan foto yang kamu pilih. Tanpa root dan tanpa akun.',
        shotAlt: 'Pemulihan foto Undeleter dengan foto terhapus yang ditemukan di tempat sampah dan folder aplikasi, empat dipilih dan siap dipulihkan',
        sections: [
          {
            h: 'Di mana Undeleter mencari foto yang terhapus',
            p: ['Saat kamu menghapus foto, Android dan banyak aplikasi tidak langsung menghapusnya sepenuhnya. Undeleter memeriksa tempat-tempat yang sering masih menyimpan salinan:'],
            list: [
              'Tempat sampah sistem dan tempat sampah aplikasi galeri serta pengelola file',
              'Folder sampah dan cache yang ditinggalkan aplikasi lain di penyimpanan',
              'File dan folder tersembunyi yang tidak ditampilkan galeri',
              'Salinan kecil yang disimpan HP untuk pratinjau. Kalau file aslinya sudah hilang, Undeleter sering masih menemukan salah satu versi beresolusi lebih rendah ini',
            ],
          },
          {
            h: 'Lihat dulu sebelum memulihkan',
            p: [
              'Setiap foto menampilkan resolusi dan ukurannya, jadi kamu bisa membedakan foto asli berukuran penuh dari salinan pratinjau yang kecil. Cari berdasarkan nama file, urutkan dan filter hasilnya, lalu buka foto mana pun sebelum memutuskan.',
              'Foto yang dipulihkan kembali ke HP dan terkumpul di Dipulihkan, jadi mudah ditemukan.',
            ],
          },
          { h: 'Format foto', p: ['JPG, PNG, HEIC, WebP, dan format gambar umum lainnya, termasuk tangkapan layar dan foto yang disimpan dari aplikasi pesan.'] },
          {
            h: 'Cara memulihkan foto yang terhapus dengan Undeleter',
            steps: [
              'Instal Undeleter dari Google Play dan izinkan akses penyimpanan yang dibutuhkan untuk memindai HP.',
              'Ketuk Gambar. Pemindaian memeriksa tempat sampah, galeri, dan media tersembunyi.',
              'Lihat foto yang ditemukan dan pilih yang kamu mau.',
              'Ketuk Pulihkan. Foto disimpan lagi ke HP kamu.',
            ],
          },
          {
            h: 'Yang perlu diketahui',
            p: [
              'Undeleter hanya bisa memulihkan foto yang masih ada di HP atau kartu SD. Begitu Android memakai ulang ruang sebuah foto, foto itu tertimpa dan tidak ada aplikasi yang bisa mengembalikannya. Karena itu, memindai segera setelah menghapus memberi peluang terbaik.',
              `Agar tidak pernah kehilangan foto baru lagi, aktifkan Photo Guard: fitur ini menyimpan salinan pribadi setiap foto baru selama ${FREE} hari (${PREM} hari dengan Premium).`,
            ],
          },
        ],
        faq: [
          { q: 'Bisakah memulihkan foto yang terhapus di Android tanpa root?', a: 'Bisa. Undeleter tidak butuh root. Aplikasi ini mencari foto yang terhapus di tempat sampah, folder aplikasi, file tersembunyi, dan salinan pratinjau yang boleh dibaca aplikasi biasa.' },
          { q: 'Kenapa foto yang dipulihkan lebih kecil dari aslinya?', a: 'Kalau file aslinya sudah hilang, terkadang Undeleter hanya menemukan salinan kecil yang disimpan HP untuk pratinjau. Setiap hasil menampilkan resolusi dan ukurannya, jadi kamu tahu lebih dulu apa yang akan didapat.' },
          { q: 'Di mana foto yang dipulihkan disimpan?', a: 'Kembali ke HP, di folder Dipulihkan yang bisa kamu buka di aplikasi dan di galeri.' },
        ],
      },
      'video-recovery': {
        name: 'Pemulihan video',
        card: 'Temukan video yang terhapus dan tersembunyi, putar pratinjaunya, dan pulihkan klip yang kamu butuhkan.',
        title: 'Memulihkan video yang terhapus di Android',
        description: 'Pulihkan video yang terhapus di Android tanpa root. Undeleter menemukan video MP4, MOV, 3GP, dan MKV yang terhapus dan tersembunyi, memutarnya lebih dulu, dan memulihkan yang kamu pilih.',
        h1: 'Pulihkan video yang terhapus di Android',
        lede: 'Undeleter mencari video yang terhapus dan tersembunyi di HP dan kartu SD, membiarkan kamu memutar setiap video sebelum dipulihkan, dan menyimpan klip pilihanmu kembali ke HP.',
        shotAlt: 'Tab File Undeleter dengan riwayat Dipulihkan, Sampah, dan Dioptimalkan, serta catatan tanpa root, tanpa unggahan, offline, dan pemulihan dari Sampah',
        sections: [
          {
            h: 'Temukan video yang terhapus dan tersembunyi',
            p: ['Video berukuran besar, jadi HP dan aplikasi sering memindahkannya ke tempat sampah dulu sebelum benar-benar dihapus. Undeleter memeriksa folder itu, tempat sampah sistem, dan folder tersembunyi yang tidak ditampilkan galeri.'],
            list: [
              'Video yang dihapus di galeri atau pengelola file',
              'Video yang disimpan aplikasi di folder tersembunyi',
              'Video di kartu SD atau flashdisk USB, dengan Pemindaian Mendalam',
            ],
          },
          { h: 'Putar sebelum memulihkan', p: ['Buka video mana pun di hasil dan tonton dulu. Pulihkan hanya klip yang kamu mau; klip disimpan lagi ke HP dan terkumpul di Dipulihkan.'] },
          { h: 'Format video', p: ['MP4, MOV, 3GP, MKV, dan format video umum lainnya.'] },
          {
            h: 'Cara memulihkan video yang terhapus dengan Undeleter',
            steps: [
              'Buka Undeleter dan ketuk Video.',
              'Tunggu sampai pemindaian selesai. Biarkan aplikasi terbuka selama memeriksa penyimpanan.',
              'Putar video yang ditemukan dan pilih yang kamu mau.',
              'Ketuk Pulihkan.',
            ],
          },
          {
            h: 'Yang perlu diketahui',
            p: [
              'Video hanya bisa dipulihkan selama masih ada di HP. Karena ukurannya besar, foto, video, dan pembaruan aplikasi baru cepat menimpa ruangnya. Pindai secepat mungkin dan jangan merekam video baru dulu.',
              'Photo Guard juga bisa menyimpan salinan pribadi video baru kalau kamu mengaktifkan opsi video.',
            ],
          },
        ],
        faq: [
          { q: 'Bisakah memulihkan video yang terhapus di HP?', a: 'Sering bisa, kalau videonya masih ada di HP. Undeleter memeriksa tempat sampah, folder tersembunyi, dan dengan Pemindaian Mendalam, kartu SD. Tidak ada aplikasi yang bisa memulihkan video yang sudah tertimpa.' },
          { q: 'Bisakah menonton video sebelum dipulihkan?', a: 'Bisa. Kamu bisa memutar video mana pun di hasil, lalu memulihkan hanya yang kamu mau.' },
          { q: 'Apakah video di kartu SD juga bisa dipulihkan?', a: 'Bisa. Pemindaian Mendalam bisa menyertakan kartu SD atau flashdisk USB selain penyimpanan internal, setelah kamu memilih drive-nya di pemilih folder Android.' },
        ],
      },
      'deep-scan': {
        name: 'Pemindaian Mendalam',
        card: 'Satu pemindaian untuk foto, video, audio, dan dokumen, termasuk file yang diganti nama, kartu SD, dan flashdisk USB.',
        title: 'Pemindaian Mendalam: pulihkan file, audio, dan dokumen yang terhapus di Android',
        description: 'Pemindaian Mendalam memulihkan foto, video, audio, dan dokumen yang terhapus di Android sekaligus, termasuk file dengan ekstensi salah atau tanpa ekstensi, di penyimpanan internal, kartu SD, dan flashdisk USB.',
        h1: 'Pemindaian Mendalam: semua jenis file dalam satu pemindaian',
        lede: 'Kalau pemindaian cepat belum cukup, Pemindaian Mendalam mencari lebih jauh. Fitur ini memeriksa foto, video, audio, dan dokumen bersama-sama, menemukan file yang disimpan dengan nama salah, dan bisa menyertakan kartu SD atau flashdisk USB.',
        shotAlt: 'Pemindaian Mendalam Undeleter: pilih foto, video, audio, dan dokumen, dengan file yang diganti nama dan pemindaian mingguan aktif',
        sections: [
          {
            h: 'Kelebihan Pemindaian Mendalam',
            list: [
              'Foto, video, audio, dan dokumen dalam satu pemindaian',
              'File tanpa ekstensi atau dengan ekstensi yang salah: file dibuka untuk melihat isinya yang sebenarnya',
              'Kartu SD atau flashdisk USB selain penyimpanan internal, dalam pemindaian yang sama',
              'Pemindaian mingguan opsional yang memberi tahu kamu saat ada foto, video, atau audio yang baru terhapus',
            ],
          },
          { h: 'Pulihkan audio dan dokumen', p: ['Pemindaian Mendalam menemukan pesan suara, rekaman, dan musik, serta dokumen seperti PDF, Word, Excel, PowerPoint, dan file teks, selama masih ada di penyimpanan.'] },
          { h: 'Kartu SD dan flashdisk USB', p: ['Pilih drive di pemilih folder Android. Undeleter lalu tetap punya akses baca dan bisa memindainya bersama penyimpanan internal. Kamu bisa mencabut akses ini kapan saja di setelan HP.'] },
          {
            h: 'Cara menjalankan Pemindaian Mendalam',
            steps: [
              'Buka Undeleter dan masuk ke tab Mendalam.',
              'Di “Pilih yang akan dipindai”, pilih foto, video, audio, dokumen, atau semuanya, dan tentukan apakah file yang diganti nama ikut dipindai. Tambahkan kartu SD atau flashdisk USB untuk ikut dipindai.',
              'Ketuk Mulai, lalu lihat hasilnya yang dikelompokkan per jenis.',
            ],
          },
          { h: 'Pindai gratis, pulihkan dengan Premium', p: ['Pemindaian Mendalam gratis, jadi kamu bisa melihat persis apa yang ditemukan sebelum memutuskan. Memulihkan hasil Pemindaian Mendalam termasuk dalam Premium. Pemindaian cepat untuk Gambar, Video, Audio, dan Dokumen tetap bisa memulihkan file di versi gratis.'] },
        ],
        faq: [
          { q: 'Apa bedanya pemindaian cepat dan Pemindaian Mendalam?', a: 'Pemindaian cepat mencari satu jenis file, misalnya foto atau video. Pemindaian Mendalam mencari foto, video, audio, dan dokumen bersama-sama, membuka file dengan ekstensi salah atau tanpa ekstensi untuk melihat isinya, dan bisa menyertakan kartu SD atau flashdisk USB.' },
          { q: 'Bisakah memulihkan file audio dan pesan suara yang terhapus?', a: 'Bisa, kalau masih ada di penyimpanan. Pemindaian Mendalam menemukan pesan suara, rekaman, dan file musik.' },
          { q: 'Apakah Pemindaian Mendalam gratis?', a: 'Menjalankan Pemindaian Mendalam gratis, jadi kamu bisa melihat apa yang ditemukan. Memulihkan hasilnya termasuk dalam Premium.' },
          { q: 'Apa fungsi pemindaian mingguan?', a: 'Kalau kamu mengaktifkannya, Undeleter memindai seminggu sekali dan mengirim notifikasi saat ada foto, video, atau audio yang baru terhapus. Kamu bisa mematikannya kapan saja.' },
        ],
      },
      'photo-guard': {
        name: 'Photo Guard',
        card: `Salinan cadangan pribadi setiap foto baru selama ${FREE} hari (${PREM} hari dengan Premium), jadi foto yang terhapus selalu bisa kembali.`,
        title: 'Photo Guard: jangan pernah kehilangan foto baru di Android lagi',
        description: `Photo Guard menyimpan salinan pribadi setiap foto baru di HP Android kamu selama ${FREE} hari (${PREM} hari dengan Premium), jadi kamu bisa memulihkannya bahkan setelah dihapus dari galeri.`,
        h1: 'Photo Guard: jangan pernah kehilangan foto baru lagi',
        lede: 'Pemulihan paling berhasil kalau masih ada yang bisa dipulihkan. Aktifkan Photo Guard dan Undeleter menyimpan salinan pribadi setiap foto baru. Kalau nanti foto itu dihapus dari galeri atau aplikasi lain, kamu bisa memulihkannya dalam hitungan detik.',
        shotAlt: 'Tab Lindungi Undeleter dengan “Lindungi file baru” aktif, sehingga setiap foto baru punya salinan pribadi untuk dipulihkan',
        sections: [
          {
            h: 'Cara kerja Photo Guard',
            p: ['Di aplikasi, Photo Guard ada di tab Lindungi, dengan nama “Lindungi file baru”.'],
            list: [
              'Pilih folder yang mau dilindungi, misalnya Kamera dan Tangkapan layar',
              'Setiap foto baru di folder itu mendapat salinan pribadi, disimpan di dalam aplikasi dan disembunyikan dari galeri',
              'Aktifkan opsi video untuk ikut melindungi video baru (video butuh ruang jauh lebih besar)',
              'Kalau foto yang dilindungi terhapus, Undeleter menampilkannya sebagai tersimpan dan kamu bisa memulihkannya',
            ],
          },
          {
            h: 'Berapa lama salinan disimpan',
            p: [
              `Salinan disimpan ${FREE} hari, atau ${PREM} hari dengan Premium, lalu dihapus otomatis. Premium juga memberi Photo Guard ruang lebih besar.`,
              'Photo Guard punya batas ruang, jadi tidak akan memenuhi HP. Kalau ruang hampir habis, fitur ini berhenti sementara, menyimpan salinan yang sudah ada, dan lanjut sendiri saat ada ruang kosong lagi.',
            ],
          },
          { h: 'Pribadi sejak awal', p: ['Salinan tetap di HP. Tidak pernah diunggah, tidak terlihat oleh galeri dan aplikasi lain, dan tidak ikut dalam cadangan perangkat atau pemindahan ke HP baru. Kamu bisa menghapus semua salinan kapan saja.'] },
          {
            h: 'Coba sendiri',
            steps: [
              'Di Undeleter, buka tab Lindungi, aktifkan “Lindungi file baru”, dan pilih folder.',
              'Ambil tangkapan layar dan tunggu beberapa detik.',
              'Hapus tangkapan layar itu dari galeri, lalu kembali ke Undeleter. Tangkapan layar tampil sebagai tersimpan, siap dipulihkan.',
            ],
          },
        ],
        faq: [
          { q: 'Apakah Photo Guard itu cadangan cloud?', a: 'Bukan. Salinan tetap di HP, tersembunyi dari galeri, dan tidak pernah diunggah. Karena itu salinan tidak melindungi kalau HP-nya sendiri hilang atau direset; untuk itu, tetap gunakan cadangan cloud.' },
          { q: 'Berapa lama Photo Guard menyimpan salinan?', a: `${FREE} hari di versi gratis dan ${PREM} hari dengan Premium. Setelah itu, salinan dihapus otomatis.` },
          { q: 'Apakah Photo Guard akan memenuhi penyimpanan?', a: 'Tidak. Fitur ini punya batas ruang. Kalau ruang HP hampir habis, fitur ini berhenti sementara dan menyimpan salinan yang sudah dibuat.' },
        ],
      },
      'duplicate-finder': {
        name: 'Pencari duplikat',
        card: 'Temukan foto, video, dan file duplikat, simpan satu salinan, dan pindahkan sisanya ke Sampah.',
        title: 'Menemukan dan menghapus foto serta file duplikat di Android',
        description: 'Temukan foto, video, dan file duplikat di Android berdasarkan isinya, simpan salinan terbaik, dan pindahkan sisanya ke Sampah Undeleter, tempat file masih bisa dipulihkan.',
        h1: 'Temukan dan hapus foto serta file duplikat',
        lede: 'Foto ganda, video yang diteruskan, dan file yang terunduh dua kali diam-diam memenuhi HP. Undeleter menemukannya dengan membandingkan isi setiap file, menandai salinan yang sebaiknya disimpan, dan memindahkan sisanya ke Sampah.',
        shotAlt: 'Layar File Duplikat Undeleter yang mengelompokkan foto identik, dengan satu salinan ditandai untuk disimpan dan sisanya dipilih',
        sections: [
          { h: 'Duplikat sungguhan, bukan sekadar nama mirip', p: ['Undeleter membandingkan file berdasarkan isinya. Pertama ia mengelompokkan file dengan ukuran sama, lalu membandingkannya langkah demi langkah sampai hanya tersisa salinan yang benar-benar sama. Jadi dua foto berbeda dengan nama yang sama tidak akan tertukar.'] },
          { h: 'Simpan salinan yang tepat', p: ['Untuk setiap kelompok, Undeleter memilih salinan yang disimpan, dan kamu memeriksa setiap kelompok sebelum ada yang dihapus.'] },
          { h: 'Tidak ada yang hilang tanpa sengaja', p: ['Duplikat yang dihapus masuk dulu ke Sampah Undeleter. File di sana selama 3 sampai 30 hari, sesuai pengaturanmu (bawaannya 7 hari), jadi kamu bisa memulihkan apa saja kalau berubah pikiran.'] },
          {
            h: 'Juga di aplikasi: foto mirip dan file besar',
            list: [
              'Foto mirip: foto beruntun dan jepretan yang hampir sama dikelompokkan agar kamu menyimpan yang terbaik',
              'Pembersih file besar: menunjukkan apa yang memenuhi penyimpanan',
            ],
          },
        ],
        faq: [
          { q: 'Bagaimana Undeleter tahu dua file itu duplikat?', a: 'Ia membandingkan isi file, bukan namanya. File dengan ukuran sama dibandingkan langkah demi langkah sampai hanya tersisa salinan yang persis sama.' },
          { q: 'Bisakah membatalkan penghapusan duplikat?', a: 'Bisa. Duplikat yang dihapus masuk ke Sampah Undeleter dan tetap di sana selama periode yang kamu atur (bawaannya 7 hari), jadi kamu bisa memulihkannya.' },
        ],
      },
      'compress-photos-videos': {
        name: 'Kompres foto & video',
        card: 'Perkecil foto dan video besar untuk mengosongkan ruang. File asli kamu tidak pernah ditimpa.',
        title: 'Mengompres foto dan video di Android untuk mengosongkan ruang',
        description: 'Kompres foto dan video besar di Android untuk mengosongkan penyimpanan. Undeleter menyimpan salinan yang lebih kecil, mempertahankan detail foto, dan tidak pernah menimpa file asli.',
        h1: 'Kompres foto dan video untuk mengosongkan ruang',
        lede: 'Foto besar, tangkapan layar lama, dan video panjang memakan sebagian besar penyimpanan HP. Undeleter menunjukkan berapa banyak yang bisa dihemat, membuat salinan yang lebih kecil, dan tidak pernah menimpa file asli.',
        shotAlt: 'Layar File Duplikat Undeleter dengan alat Optimalkan foto dan Optimalkan video untuk memperkecil foto dan video besar',
        sections: [
          { h: 'Lihat ke mana penyimpananmu terpakai', p: ['Undeleter mengelompokkan media kamu, misalnya foto besar, tangkapan layar lama, dan gambar unduhan, dan menunjukkan lebih dulu berapa ruang yang bisa dikosongkan tiap kelompok.'] },
          { h: 'Hanya yang memang jadi lebih kecil', p: ['Foto yang sudah terkompres dengan baik dibiarkan, jadi kualitas tidak berkurang sia-sia. Detail foto, seperti tanggal pengambilan, tetap ada di salinan baru.'] },
          {
            h: 'File asli kamu tetap aman',
            list: [
              'Salinan yang lebih kecil disimpan di Pictures/Undeleter/Optimised',
              'File asli tidak pernah ditimpa',
              'Kalau kamu memilih mengganti file asli, file itu masuk dulu ke Sampah Undeleter, tempat masih bisa dipulihkan',
            ],
          },
          { h: 'Video di latar belakang', p: ['Kompresi video tetap berjalan walau kamu keluar dari aplikasi, dengan notifikasi yang menunjukkan progresnya.'] },
        ],
        faq: [
          { q: 'Apakah foto yang dikompres jadi turun kualitasnya?', a: 'Salinan terkompres lebih kecil dengan sedikit detail yang hilang. Undeleter melewati foto yang sudah terkompres dengan baik dan tidak pernah menimpa file asli, jadi kamu bisa membandingkan dulu sebelum mengganti apa pun.' },
          { q: 'Di mana foto dan video terkompres disimpan?', a: 'Di Pictures/Undeleter/Optimised di HP kamu.' },
        ],
      },
    },
    faqGroups: [
      {
        title: 'Memulihkan file',
        items: [
          { q: 'Bagaimana cara memulihkan foto yang terhapus di Android tanpa root?', a: 'Instal Undeleter, ketuk Gambar, dan biarkan aplikasi memindai. Aplikasi memeriksa tempat sampah, folder aplikasi, file tersembunyi, dan salinan pratinjau, dan semua itu tidak butuh root. Lihat apa yang ditemukan, pilih foto yang kamu mau, lalu ketuk Pulihkan.' },
          { q: 'Bisakah memulihkan video yang terhapus di HP?', a: 'Sering bisa, kalau videonya masih ada di HP. Ketuk Video atau jalankan Pemindaian Mendalam, putar video yang ditemukan, dan pulihkan yang kamu mau.' },
          { q: 'Bisakah Undeleter memulihkan semua file yang terhapus?', a: 'Tidak ada aplikasi yang bisa. Undeleter hanya memulihkan file yang masih ada di HP atau kartu SD. Begitu Android memakai ulang ruang sebuah file, file itu tertimpa dan tidak ada aplikasi yang bisa mengembalikannya. Memindai segera setelah menghapus memberi peluang terbaik.' },
          { q: 'Bisakah memulihkan file dari bertahun-tahun lalu atau setelah reset?', a: 'Sangat kecil kemungkinannya. Seiring waktu dan setelah reset, ruang file lama hampir selalu sudah tertimpa. Undeleter paling membantu untuk file yang baru terhapus, dan Photo Guard melindungi foto baru mulai sekarang.' },
          { q: 'Kenapa beberapa foto yang dipulihkan resolusinya lebih rendah?', a: 'Kalau file aslinya sudah hilang, Undeleter mungkin masih menemukan salinan kecil yang disimpan HP untuk pratinjau. Setiap hasil menampilkan resolusi dan ukurannya, jadi kamu tahu sebelum memulihkan.' },
          { q: 'Ke mana file yang dipulihkan disimpan?', a: 'Kembali ke HP, terkumpul di Dipulihkan, yang bisa kamu buka di aplikasi.' },
          { q: 'Apakah bisa untuk kartu SD?', a: 'Bisa. Pemindaian Mendalam bisa menyertakan kartu SD atau flashdisk USB setelah kamu memilihnya di pemilih folder Android. Pemindaian Mendalam gratis; memulihkan hasilnya termasuk dalam Premium.' },
          { q: 'Bisakah memulihkan pesan atau kontak yang terhapus?', a: 'Tidak. Undeleter memulihkan file: foto, video, audio, dan dokumen. Aplikasi ini tidak bisa memulihkan pesan chat, kontak, atau riwayat panggilan.' },
        ],
      },
      {
        title: 'Privasi dan keamanan',
        items: [
          { q: 'Apakah file saya keluar dari HP?', a: 'Tidak. Pemindaian, pemulihan, Photo Guard, dan semua fitur lainnya berjalan di HP. File kamu tidak pernah diunggah, dan Undeleter tidak butuh akun.' },
          { q: 'Kenapa Undeleter meminta akses ke semua file?', a: 'Untuk mencari file yang bisa dipulihkan, tersembunyi, duplikat, dan berukuran besar di penyimpanan, serta untuk menyimpan file yang dipulihkan. Android hanya menyediakan izin ini dalam bentuk semua atau tidak sama sekali. Kamu bisa mencabutnya kapan saja di setelan HP.' },
          { q: 'Apakah Undeleter bisa dipakai tanpa internet?', a: 'Bisa. Semua fitur berjalan offline. Internet hanya dipakai untuk iklan dan langganan.' },
          { q: 'Bisakah aplikasinya dikunci?', a: 'Bisa. Kunci aplikasi melindungi Dipulihkan, Sampah, dan Photo Guard dengan PIN atau sidik jari.' },
        ],
      },
      {
        title: 'Harga, iklan, dan Premium',
        items: [
          { q: 'Apakah Undeleter gratis?', a: 'Undeleter gratis diunduh dan untuk memindai. Kamu bisa memulihkan file dari pemindaian cepat setelah iklan singkat, atau memilih Premium untuk pemulihan tanpa batas, pemulihan hasil Pemindaian Mendalam, dan tanpa iklan.' },
          { q: 'Apa saja yang didapat dengan Premium?', a: `Pemulihan tanpa batas, pemulihan hasil Pemindaian Mendalam, tanpa iklan, dan salinan Photo Guard disimpan ${PREM} hari, bukan ${FREE}, dengan ruang lebih besar. Premium adalah langganan opsional mingguan, bulanan, atau tahunan.` },
          { q: 'Bagaimana cara membatalkan Premium?', a: 'Di Google Play Store, buka Pembayaran & langganan, lalu Langganan. Premium tetap aktif sampai akhir periode yang sudah dibayar. Mencopot aplikasi tidak membatalkan langganan.' },
        ],
      },
    ],
  },

  pages: {
    home: {
      title: 'Undeleter: pulihkan foto, video & file yang terhapus di Android',
      description: 'Pulihkan foto, video, audio, dan dokumen yang terhapus di Android tanpa root. Lihat dulu sebelum memulihkan, lindungi foto baru dengan Photo Guard, dan kosongkan ruang. File kamu tidak pernah keluar dari HP.',
      eyebrow: 'Pemulihan foto, video, dan file untuk Android',
      h1: 'Pulihkan foto, video, dan file yang terhapus di Android',
      lede: 'Tidak sengaja menghapus sesuatu? Undeleter memindai HP, menunjukkan apa yang ditemukan, dan hanya memulihkan yang kamu pilih. Tanpa root, tanpa akun, dan file kamu tidak pernah keluar dari HP.',
      howLink: 'Cara kerjanya',
      highlightsLabel: 'Keunggulan',
      highlights: ['Tanpa root', 'Offline', 'Tanpa akun', 'Android 7+'],
      heroAlt: 'Layar beranda Undeleter dengan Gambar, Video, Audio, dan Dokumen untuk dipulihkan, serta pesan bahwa 12 foto berhasil dipulihkan',
      bannerAlt: 'Undeleter: pulihkan foto dan video yang terhapus. Lebih dari 250.000 pengguna memercayai Undeleter; 4 in 1 untuk foto, video, audio, dan dokumen; tanpa root, tidak ada yang diunggah, bisa offline, pulihkan dari Sampah',
      howEyebrow: 'Cara kerjanya',
      howH2: 'Tiga langkah untuk mendapatkan file kamu kembali',
      featuresEyebrow: 'Fitur',
      featuresH2: 'Pulihkan, lindungi, dan kosongkan ruang dalam satu aplikasi',
      showcase: [
        {
          eyebrow: 'Pemindaian Mendalam',
          title: 'Mencari lebih jauh saat pemindaian cepat belum cukup',
          text: 'Pemindaian Mendalam memeriksa foto, video, audio, dan dokumen sekaligus, membuka file yang salah nama, dan bisa menyertakan kartu SD atau flashdisk USB. Memindai gratis; memulihkan hasilnya termasuk dalam Premium.',
          points: ['Semua jenis file dalam satu pemindaian', 'Menemukan file yang diganti nama dan tanpa ekstensi', 'Pemindaian mingguan opsional untuk file yang baru terhapus'],
          alt: 'Pemindaian Mendalam Undeleter: pilih foto, video, audio, dan dokumen, dengan file yang diganti nama',
        },
        {
          eyebrow: 'Photo Guard',
          title: 'Salinan cadangan pribadi setiap foto baru',
          text: `Aktifkan Photo Guard dan setiap foto baru mendapat salinan pribadi selama ${FREE} hari (${PREM} hari dengan Premium). Kalau nanti terhapus, kamu bisa memulihkannya dalam hitungan detik.`,
          points: ['Pilih folder yang mau dilindungi', 'Salinan tetap di HP, tersembunyi dari galeri', 'Berhenti sendiri saat ruang hampir habis'],
          alt: 'Tab Lindungi dengan “Lindungi file baru” aktif, menyimpan salinan pribadi setiap foto baru',
        },
        {
          eyebrow: 'Kosongkan ruang',
          title: 'Perkecil foto dan video besar, simpan file asli',
          text: 'Lihat berapa ruang yang dipakai foto besar, tangkapan layar lama, dan unduhan, buat salinan yang lebih kecil, dan hapus duplikat. File asli tidak pernah ditimpa.',
          points: ['Kompresi foto dan video', 'Pencari file duplikat', 'File yang dihapus menunggu di Sampah sebelum hilang'],
          alt: 'File Duplikat Undeleter dengan foto identik yang dikelompokkan, serta alat Optimalkan foto dan Optimalkan video',
        },
      ],
      typesEyebrow: 'Yang bisa dipulihkan',
      typesH2: 'Foto, video, audio, dan dokumen',
      goodToKnow: 'Perlu diketahui',
      soonH2: 'Kenapa harus segera memindai',
      soonP: 'Saat kamu menghapus file, Android menandai ruangnya sebagai kosong tapi tidak langsung menghapusnya. Sampai ada data baru yang ditulis di sana, file itu sering masih bisa ditemukan. Begitu ruangnya dipakai ulang, file itu tertimpa dan tidak ada aplikasi yang bisa memulihkannya.',
      soonPoints: ['Pindai secepat mungkin setelah menghapus', 'Jangan ambil foto atau video baru sebelum memindai', 'Aktifkan Photo Guard agar foto baru selalu bisa dipulihkan'],
      soonLink: 'Apa yang bisa dan tidak bisa dipulihkan Undeleter',
      privacyEyebrow: 'Pribadi sejak awal',
      privacyH2: 'File kamu tetap di HP',
      privacyP: 'Undeleter tidak punya server yang menerima file kamu. Semuanya terjadi di perangkat kamu.',
      allQuestions: 'Semua pertanyaan',
    },
    how: {
      title: 'Cara Undeleter memulihkan file yang terhapus (dan batasannya)',
      description: 'Cara Undeleter menemukan dan memulihkan foto, video, dan file yang terhapus di Android tanpa root, kenapa file yang tertimpa tidak bisa kembali, dan bagaimana privasimu dilindungi.',
      h1: 'Cara Undeleter memulihkan file yang terhapus',
      lede: 'Apa yang terjadi saat kamu menghapus file, di mana Undeleter mencari, dan gambaran jujur tentang apa yang bisa dan tidak bisa dipulihkan.',
      shotAlt: 'Pemulihan foto Undeleter dengan foto terhapus yang ditemukan di tempat sampah dan folder aplikasi, siap dipulihkan',
      bodyHtml: `
<h2>Apa yang terjadi saat kamu menghapus file</h2>
<p>Menghapus file biasanya tidak langsung menghilangkannya. Sering kali file masuk dulu ke tempat sampah, milik Android atau milik aplikasi tempat kamu menghapusnya. Bahkan setelah itu, Android hanya menandai ruangnya sebagai kosong. Datanya tetap ada sampai ada data baru yang ditulis di atasnya.</p>
<p>Karena itu file yang baru terhapus jauh lebih mudah dipulihkan daripada file lama, dan karena itu sebaiknya kamu memindai sebelum mengambil foto baru atau memasang pembaruan.</p>
<h2>Di mana Undeleter mencari</h2>
<p>Pemindaian berjalan dalam lima tahap yang bisa kamu lihat di layar:</p>
<ol>
<li><strong>Membaca tempat sampah sistem.</strong> Sejak Android 11, file yang baru terhapus disimpan sementara di tempat sampah sistem. Undeleter membacanya lebih dulu.</li>
<li><strong>Mencari di tempat sampah.</strong> Galeri, pengelola file, dan aplikasi lain sering punya tempat sampah sendiri di penyimpanan.</li>
<li><strong>Mengindeks galeri.</strong> Undeleter membandingkan isi tempat-tempat itu dengan yang masih ada di galeri.</li>
<li><strong>Mencari media tersembunyi.</strong> File dan folder tersembunyi, serta salinan pratinjau kecil yang disimpan HP.</li>
<li><strong>Memeriksa temuan.</strong> Undeleter memeriksa apa yang ditemukan sebelum menampilkannya.</li>
</ol>
<p>Pemindaian Mendalam mencari lebih jauh: juga mencari audio dan dokumen, membuka file dengan ekstensi salah atau tanpa ekstensi untuk melihat isinya, dan bisa menyertakan kartu SD atau flashdisk USB.</p>
<h2>Pindai, lihat, pulihkan</h2>
<ol>
<li><strong>Pindai.</strong> Pilih Gambar, Video, Audio, atau Dokumen, atau jalankan Pemindaian Mendalam untuk mencari semuanya sekaligus.</li>
<li><strong>Lihat.</strong> Lihat apa yang ditemukan Undeleter. Cari, urutkan, dan filter hasilnya, lalu buka file mana pun untuk mengeceknya.</li>
<li><strong>Pulihkan.</strong> Pilih file yang kamu mau dan ketuk Pulihkan. File disimpan lagi ke HP, terkumpul di Dipulihkan.</li>
</ol>
<h2>Yang tidak bisa dipulihkan Undeleter</h2>
<p>Kami lebih memilih jujur daripada berjanji berlebihan:</p>
<ul>
<li><strong>File yang tertimpa.</strong> Begitu Android memakai ulang ruang sebuah file, file itu hilang bagi aplikasi mana pun, termasuk aplikasi kami.</li>
<li><strong>File yang sangat lama atau dari sebelum reset pabrik.</strong> Ruangnya hampir selalu sudah lama dipakai ulang.</li>
<li><strong>Pesan, kontak, dan riwayat panggilan.</strong> Undeleter memulihkan file: foto, video, audio, dan dokumen.</li>
<li><strong>File yang hanya ada di cloud.</strong> Periksa tempat sampah layanan cloud kamu.</li>
</ul>
<p>Kalau pemindaian tidak menemukan apa pun, biasanya file itu sudah tertimpa. Agar tidak terjadi lagi pada foto baru, aktifkan <a href="@/features/photo-guard/">Photo Guard</a>.</p>
<h2>Privasi kamu</h2>
<ul>
<li>Semua fitur berjalan di HP dan offline. File kamu tidak pernah diunggah, dan tidak ada server yang menerimanya.</li>
<li>Undeleter meminta <strong>akses ke semua file</strong> untuk mencari di penyimpanan dan menyimpan file yang dipulihkan. Android hanya menyediakan izin ini dalam bentuk semua atau tidak sama sekali; kamu bisa mencabutnya kapan saja di setelan HP.</li>
<li>Tidak perlu akun dan tidak perlu root.</li>
<li>Internet hanya dipakai untuk iklan di versi gratis dan untuk langganan.</li>
</ul>
<p>Detail lengkapnya ada di <a href="@/privacy-policy/" hreflang="en">Kebijakan privasi</a> (dalam bahasa Inggris).</p>
<h2>Gratis dan Premium</h2>
<p>Undeleter gratis diunduh dan untuk memindai. Kamu bisa memulihkan file setelah iklan singkat, atau memilih Premium: pemulihan tanpa batas, tanpa iklan, dan salinan Photo Guard disimpan ${PREM} hari, bukan ${FREE}. Memulihkan hasil Pemindaian Mendalam juga termasuk dalam Premium; Pemindaian Mendalam sendiri gratis. Premium adalah langganan opsional yang diperpanjang otomatis dan bisa dibatalkan kapan saja di Google Play.</p>`,
      tipHtml: 'Tips: sebelum memindai, cek album <strong class="text-text">Baru saja dihapus</strong> atau <strong class="text-text">Sampah</strong> di galeri, juga tempat sampah layanan cloud kamu. Kalau filenya ada di sana, kamu bisa memulihkannya dengan sekali ketuk.',
    },
    faq: {
      title: 'FAQ Undeleter: memulihkan foto, video, dan file yang terhapus',
      description: 'Jawaban seputar memulihkan foto dan video yang terhapus di Android dengan Undeleter: root, kartu SD, batasan, privasi, izin, iklan, dan Premium.',
      h1: 'Pertanyaan umum',
      crumb: 'FAQ',
      askPrefix: 'Tidak menemukan jawabannya? Kirim email ke',
    },
    contact: {
      title: 'Hubungi dukungan Undeleter',
      description: 'Punya pertanyaan, laporan bug, atau masukan untuk aplikasi Undeleter? Kirim email ke tim Undeleter di MobiSaving Technologies.',
      h1: 'Hubungi kami',
      crumb: 'Kontak',
      lede: 'Punya pertanyaan, menemukan bug, atau punya ide? Kirim email ke tim Undeleter.',
      email: 'Email',
      mailSubject: 'Undeleter',
      publisher: 'Penerbit',
      refund: 'Untuk pengembalian dana atau pembatalan langganan, gunakan Google Play: Pembayaran & langganan, lalu Langganan. Pembayaran ditangani Google, jadi lebih cepat lewat sana daripada lewat kami.',
      problemH2: 'Mau melaporkan masalah?',
      helps: 'Akan sangat membantu kalau kamu menyertakan:',
      tips: ['Model HP dan versi Android', 'Layar atau fitur yang sedang kamu pakai', 'Apa yang kamu harapkan dan apa yang terjadi', 'Tangkapan layar, kalau bisa'],
      dontSend: 'Mohon jangan kirim file yang sedang kamu coba pulihkan. Undeleter berjalan di HP kamu, dan kami tidak pernah membutuhkan file kamu untuk membantu.',
      moreHtml: 'Banyak pertanyaan sudah terjawab di <a href="@/faq/">FAQ</a> dan <a href="@/how-it-works/">Cara kerja</a>.',
    },
    features: {
      title: 'Fitur: pemulihan foto, video, dan file untuk Android',
      description: 'Semua yang dilakukan Undeleter: pemulihan foto dan video, Pemindaian Mendalam untuk audio dan dokumen, Photo Guard, pencari duplikat, kompresi foto dan video, Sampah, dan Kunci aplikasi.',
      h1: 'Semua yang dilakukan Undeleter',
      lede: 'Pulihkan foto, video, audio, dan dokumen yang terhapus, lindungi foto baru sebelum hilang, dan kosongkan ruang tanpa mempertaruhkan file asli.',
      recover: 'Pulihkan dan lindungi',
      freeUp: 'Kosongkan ruang',
      also: 'Juga di aplikasi',
      fileTypes: 'Jenis file',
    },
    feature: {
      tryIt: (name: string) => `Coba ${name} di HP kamu. Gratis diunduh dan untuk memindai.`,
      stepGuides: 'Panduan langkah demi langkah',
      commonQ: (name: string) => `${name}: pertanyaan umum`,
      more: 'Lainnya di Undeleter',
    },
    guides: {
      title: 'Panduan pemulihan Android: foto, video, dan file',
      description: 'Panduan langkah demi langkah untuk memulihkan foto, video, audio, dan dokumen yang terhapus di HP Android, termasuk Samsung Galaxy, dimulai dari langkah gratis.',
      h1: 'Panduan pemulihan',
      lede: 'Bantuan jujur langkah demi langkah untuk mendapatkan kembali foto, video, dan file yang terhapus di Android. Setiap panduan dimulai dari langkah gratis, karena file yang hilang mungkin masih ada di tempat sampah.',
    },
  },

  guides: {
    'recover-deleted-photos-android-no-root': {
      title: 'Memulihkan foto yang terhapus di Android tanpa root',
      h1: 'Cara memulihkan foto yang terhapus di Android tanpa root',
      description: 'Langkah demi langkah: cek tempat sampah dulu, lalu pindai HP tanpa root untuk mencari foto yang terhapus. Apa yang berhasil, apa yang tidak, dan cara agar tidak kehilangan foto lagi.',
      card: 'Tempat gratis yang perlu dicek lebih dulu, lalu cara memindai HP tanpa root untuk mencari foto yang terhapus.',
    },
    'recover-deleted-videos-android': {
      title: 'Memulihkan video yang terhapus di Android',
      h1: 'Cara memulihkan video yang terhapus di Android',
      description: 'Menghapus video di HP Android? Cek tempat sampah ini dulu, lalu pindai video yang terhapus dan tersembunyi. Kenapa video cepat tertimpa dan apa yang harus dilakukan sekarang.',
      card: 'Video lebih cepat tertimpa daripada foto. Apa yang harus segera dilakukan dan cara mendapatkannya kembali.',
    },
    'recover-deleted-files-and-media-android': {
      title: 'Memulihkan file dan dokumen yang terhapus di Android',
      h1: 'Cara memulihkan file, audio, dan dokumen yang terhapus di Android',
      description: 'Pulihkan dokumen, pesan suara, dan file lain yang terhapus di Android: ke mana file yang terhapus pergi, tempat sampah mana yang perlu dicek, dan cara menemukan file yang salah nama.',
      card: 'Dokumen, pesan suara, musik, dan file lain: ke mana perginya saat dihapus dan cara menemukannya.',
    },
    'check-recently-deleted-first': {
      title: 'Menghapus foto? Cek tempat sampah Android ini',
      h1: 'Tidak sengaja menghapus foto? Cek tempat sampah ini dulu',
      description: 'Sebelum memasang apa pun, cek folder Baru saja dihapus, Sampah, dan Recycle Bin di HP Android kamu. Di mana letaknya dan berapa lama file disimpan di sana.',
      card: 'Sebagian besar foto yang terhapus masih ada di tempat sampah. Tempat yang perlu dicek di Android, dalam dua menit.',
    },
    'recover-deleted-photos-samsung': {
      title: 'Memulihkan foto yang terhapus di Samsung Galaxy',
      h1: 'Cara memulihkan foto yang terhapus di Samsung Galaxy',
      description: 'Pulihkan foto yang terhapus di Samsung Galaxy: Sampah di Galeri, Sampah di File Saya, OneDrive, dan Google Foto, lalu pemindaian kalau semuanya kosong.',
      card: 'Sampah di Galeri, File Saya, OneDrive, dan Google Foto, lalu pemindaian kalau semua tempat sampah kosong.',
    },
  },
};

export default id;
