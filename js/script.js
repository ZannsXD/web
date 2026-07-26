document.addEventListener('DOMContentLoaded', function () {

  // ========== LUCIDE ICONS ==========
  if (window.lucide) {
    lucide.createIcons();
  }

  // ========== AOS INIT ==========
  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-in-out'
    });
  }

  // ========== TYPED.JS ==========
  const typedEl = document.getElementById('typed');
  if (typedEl && window.Typed) {
    new Typed('#typed', {
      strings: [
        "Aku adalah sistem otomatis (Bot WhatsApp) yang dapat membantu melakukan berbagai hal, mencari, serta mendapatkan data atau informasi hanya melalui WhatsApp.",
        "Vanyla Ai adalah bot WhatsApp yang dapat kamu gunakan sebagai alat untuk membuat stiker, mendengarkan musik, dan bermain game RPG secara real-time.",
        "Vanyla Ai juga merupakan bot yang sangat menjaga privasi penggunanya. Data yang tersimpan di Vanyla Ai akan dihapus setiap minggu untuk memastikan keamanan dan kerahasiaan data kamu."
      ],
      typeSpeed: 20,
      backSpeed: 10,
      backDelay: 3000,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: '|',
      autoInsertCss: true
    });
  }

  // ========== MOBILE MENU ==========
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      this.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });

    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
      });
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
      }
    });
  }

  // ========== NAVBAR SCROLL ==========
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ========== PROGRESS BAR ==========
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollProgress = (scrollTop / scrollHeight) * 100;
      progressBar.style.width = scrollProgress + '%';
    });
  }

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========== PRICING CARD SOUND ==========
  const pricingCards = document.querySelectorAll('.pricing-card');
  if (pricingCards.length) {
    const hoverSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
    hoverSound.volume = 0.3;

    pricingCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0;
        hoverSound.play().catch(e => console.log("Sound play prevented:", e));
      });
    });
  }

  // ========== SHOP: KATEGORI FILTER ==========
  const categoryBtns = document.querySelectorAll('.category-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (categoryBtns.length && productCards.length) {
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const filter = this.dataset.filter;

        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        productCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden-product');
          } else {
            card.classList.add('hidden-product');
          }
        });

        if (window.AOS) {
          AOS.refresh();
        }
      });
    });
  }

  // ========== SHOP: PRODUCT DATA ==========
  const productData = {
    sewa: {
      name: 'Sewa Bot Vanyla AI',
      image: 'https://files.catbox.moe/4cjkdd.jpg',
      desc: 'Bot WhatsApp aktif langsung di grup kamu dengan berbagai fitur keren. Tersedia 3 pilihan paket.',
      details: `
        <h4><i data-lucide="info"></i> Daftar Paket Sewa</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> <strong>Sewa Only</strong> — Rp5.000/bulan</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Bot aktif di grup, Fitur Anti Link, 50 limit/hari per member</li>
          <li><i data-lucide="check-circle"></i> <strong>Sewa + Premium Basic</strong> — Rp7.000/bulan</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Akses premium untuk 1–2 admin, cocok untuk grup kecil</li>
          <li><i data-lucide="check-circle"></i> <strong>Sewa + Premium Normal</strong> — Rp10.000/bulan</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Akses premium untuk semua admin, fitur lengkap</li>
          <li style="margin-top:0.5rem;"><i data-lucide="alert-circle"></i> Semua harga berlaku untuk 1 grup</li>
          <li><i data-lucide="alert-circle"></i> Penambahan grup dikenakan biaya sesuai paket</li>
        </ul>
      `
    },
    premium: {
      name: 'Premium Vanyla AI',
      image: 'https://files.catbox.moe/acf9ph.jpg',
      desc: 'Akses premium unlimited, bisa pakai bot lewat private chat. Tersedia 3 pilihan paket.',
      details: `
        <h4><i data-lucide="info"></i> Daftar Paket Premium</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> <strong>Premium Only</strong> — Rp2.000/bulan</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Unlimited limit, akses semua fitur premium, bisa via private chat</li>
          <li><i data-lucide="check-circle"></i> <strong>Premium + Sewa Basic</strong> — Rp7.000/bulan</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Premium 1–2 admin + bot aktif di grup</li>
          <li><i data-lucide="check-circle"></i> <strong>Premium + Sewa VIP</strong> — Rp15.000/bulan</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Semua admin & member premium, unlimited limit, bot aktif di grup</li>
          <li style="margin-top:0.5rem;"><i data-lucide="alert-circle"></i> Semua harga berlaku untuk 1 grup</li>
          <li><i data-lucide="alert-circle"></i> Penambahan grup dikenakan biaya sesuai paket</li>
        </ul>
      `
    },
    script: {
      name: 'Script Vanyla AI',
      image: 'https://files.catbox.moe/anu6ko.jpg',
      desc: 'Beli source code lengkap script Vanyla AI untuk dipakai sendiri. Full akses tanpa batas.',
      details: `
        <h4><i data-lucide="info"></i> Detail Produk</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> Harga: Rp30.000</li>
          <li><i data-lucide="check-circle"></i> Source code lengkap</li>
          <li><i data-lucide="check-circle"></i> Full akses tanpa batas</li>
          <li><i data-lucide="check-circle"></i> Bisa digunakan untuk bot sendiri</li>
          <li><i data-lucide="alert-circle"></i> Untuk dipakai sendiri</li>
          <li><i data-lucide="alert-circle"></i> Tidak untuk dijual kembali</li>
        </ul>
      `
    },
    jadibot: {
      name: 'Jasa Jadi Bot',
      image: 'https://files.catbox.moe/q7znx1.jpg',
      desc: 'Dibuatkan bot WhatsApp baru dari nol, sesuai kebutuhanmu. Harga sesuai tingkat kesulitan.',
      details: `
        <h4><i data-lucide="info"></i> Detail Jasa</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> Harga: Rp10.000 – Rp30.000</li>
          <li><i data-lucide="check-circle"></i> Bot dibuat dari nol</li>
          <li><i data-lucide="check-circle"></i> Sesuai permintaan fitur</li>
          <li><i data-lucide="alert-circle"></i> Harga menyesuaikan tingkat kesulitan</li>
          <li><i data-lucide="alert-circle"></i> Waktu pengerjaan 1-3 hari</li>
        </ul>
      `
    },
    rename: {
      name: 'Rename Script',
      image: 'https://files.catbox.moe/ls2xb7.jpg',
      desc: 'Ganti nama & tampilan (branding) pada script bot yang sudah ada. Hasil rapi dan cepat.',
      details: `
        <h4><i data-lucide="info"></i> Detail Jasa</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> Harga: Rp1.000 – Rp5.000</li>
          <li><i data-lucide="check-circle"></i> Ganti nama script</li>
          <li><i data-lucide="check-circle"></i> Ganti tampilan (branding)</li>
          <li><i data-lucide="alert-circle"></i> Harga sesuai jumlah yang direname</li>
          <li><i data-lucide="alert-circle"></i> Proses cepat</li>
        </ul>
      `
    },
    fixfitur: {
      name: 'Fix Fitur',
      image: 'https://files.catbox.moe/p610dr.jpg',
      desc: 'Perbaikan untuk fitur bot yang error atau tidak jalan. Harga sesuai tingkat kesulitan.',
      details: `
        <h4><i data-lucide="info"></i> Detail Jasa</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> Harga sesuai kesulitan</li>
          <li><i data-lucide="check-circle"></i> Perbaikan fitur error</li>
          <li><i data-lucide="check-circle"></i> Bisa konsultasi dulu</li>
          <li><i data-lucide="alert-circle"></i> Harga dinegosiasikan setelah cek</li>
          <li><i data-lucide="alert-circle"></i> Bisa tambah fitur sekalian (Tambahan)</li>
        </ul>
      `
    },
    runbot: {
      name: 'Run Bot',
      image: 'https://files.catbox.moe/in9cww.jpg',
      desc: 'Dibantu jalankan (nyalakan) bot punyamu supaya online. Cepat dan praktis.',
      details: `
        <h4><i data-lucide="info"></i> Detail Jasa</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> Harga: Rp1.000</li>
          <li><i data-lucide="check-circle"></i> Bot langsung online</li>
          <li><i data-lucide="check-circle"></i> Proses cepat</li>
          <li><i data-lucide="alert-circle"></i> Bot harus sudah siap run</li>
        </ul>
      `
    },
    qr: {
      name: 'Design QR / QRIS',
      image: 'https://files.catbox.moe/bwpq3k.jpg',
      desc: 'Dibuatkan desain QR/QRIS baru atau edit yang sudah ada. Logo, warna, pola custom — semua bisa.',
      details: `
        <h4><i data-lucide="info"></i> Daftar Jasa QR / QRIS</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> <strong>Edit Pattern QR/QRIS</strong> — Rp500</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Ubah warna atau pola pada QR/QRIS yang sudah ada</li>
          <li><i data-lucide="check-circle"></i> <strong>Design QR/QRIS Baru</strong> — Rp5.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Desain baru dengan logo/tema custom, hasil HD</li>
          <li style="margin-top:0.5rem;"><i data-lucide="alert-circle"></i> Wajib menyertakan logo jika ingin pakai logo</li>
          <li><i data-lucide="alert-circle"></i> Revisi 1x gratis</li>
        </ul>
      `
    },
    edit: {
      name: 'Paid Edit Alight Motion',
      image: 'https://files.catbox.moe/z4r5o2.jpg',
      desc: 'Jasa edit video Alight Motion: JJ Basic, Sad/Bucin, Collab, MLBB, Loading Screen, HD Video/Foto, dan lainnya.',
      details: `
        <h4><i data-lucide="info"></i> Daftar Jasa Edit Video</h4>
        <ul>
          <li><i data-lucide="check-circle"></i> <strong>JJ Basic</strong> — Rp2.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video simple untuk feed atau story sehari-hari</li>
          <li><i data-lucide="check-circle"></i> <strong>Video Sad / Bucin</strong> — Rp3.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video bertema galau/romantis</li>
          <li><i data-lucide="check-circle"></i> <strong>JJ Collab Duo</strong> — Rp3.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video gabungan untuk 2 orang (couple/duo)</li>
          <li><i data-lucide="check-circle"></i> <strong>JJ Collab Trio</strong> — Rp3.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video gabungan untuk 3 orang</li>
          <li><i data-lucide="check-circle"></i> <strong>JJ Collab 4 Orang</strong> — Rp4.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video gabungan untuk 4 orang</li>
          <li><i data-lucide="check-circle"></i> <strong>JJ Collab 5–6 Orang</strong> — Rp5.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video gabungan untuk 5 sampai 6 orang</li>
          <li><i data-lucide="check-circle"></i> <strong>Gameplay MLBB</strong> — Rp3.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Edit video rekaman gameplay Mobile Legends</li>
          <li><i data-lucide="check-circle"></i> <strong>Loading Screen</strong> — Rp2.000</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Video animasi pendek untuk layar loading/intro konten</li>
          <li><i data-lucide="check-circle"></i> <strong>HD Video</strong> — Rp1.000/video</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Tingkatkan kualitas video jadi HD (jika bahan belum HD)</li>
          <li><i data-lucide="check-circle"></i> <strong>HD Foto</strong> — Rp500/foto</li>
          <li style="margin-left:1.6rem;font-size:0.85rem;">Tingkatkan kualitas foto jadi HD (jika bahan belum HD)</li>
          <li style="margin-top:0.5rem;"><i data-lucide="alert-circle"></i> Wajib bawa preset sendiri (max 5MB atau .xml)</li>
          <li><i data-lucide="alert-circle"></i> Hasil HD tanpa watermark</li>
          <li><i data-lucide="alert-circle"></i> Jika bahan sudah HD, tidak dikenakan biaya HD</li>
        </ul>
      `
    }
  };

  // ========== SHOP: MODAL LOGIC ==========
  const productModal = document.getElementById('productModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalDetails = document.getElementById('modalDetails');
  const modalOrderBtn = document.getElementById('modalOrderBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const closeModalBtn2 = document.getElementById('closeModalBtn2');

  function openModal(productId) {
    const data = productData[productId];
    if (!data) return;

    modalImage.src = data.image;
    modalTitle.textContent = data.name;
    modalDesc.textContent = data.desc;
    modalDetails.innerHTML = data.details;
    modalOrderBtn.href = 'https://wa.me/6285168634922';
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    if (window.lucide) {
      lucide.createIcons();
    }
  }

  function closeModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Event: Buka modal dari tombol produk
  document.querySelectorAll('.btn-open-modal').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.dataset.product;
      openModal(productId);
    });
  });

  // Event: Tutup modal
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  if (closeModalBtn2) {
    closeModalBtn2.addEventListener('click', closeModal);
  }

  // Event: Klik overlay
  if (productModal) {
    productModal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal();
      }
    });
  }

  // Event: Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && productModal && productModal.classList.contains('active')) {
      closeModal();
    }
  });

});