// Data konten (diperbarui dan diperpanjang dengan materi baru)
const featureData = {
    // --- FITUR INTI ---
    
    sejarah: {
        title: "Sejarah Pilar Energi Lokal: Garis Waktu Kearifan Nusantara",
        description: `
            <p><strong>Arsip Evolusioner dan Etnografi:</strong> Fitur ini memetakan garis waktu historis bagaimana masyarakat Nusantara berinteraksi dengan energi, mulai dari masa pra-modern hingga adaptasi teknologi hijau saat ini. Tujuannya adalah menempatkan inovasi modern dalam konteks akar budaya yang mendalam.</p>
            
            <h4>Materi Utama dalam Sejarah Energi Lokal:</h4>
            <div style="padding-left: 20px;">
            <ul>
                <li><strong>Abad Pra-Kolonial (Era Pengelolaan):</strong> Fokus pada konsep energi sebagai **hasil sinergi alam dan manusia**. Energi terutama diperoleh dari biomassa terkelola (kayu dari hutan adat) dan energi mekanik (irigasi Subak Bali, kincir air sederhana). Filosofi: **Harmoni, bukan Eksploitasi**.</li>
                <li><strong>Masa Kolonial (Era Eksploitasi dan Eksperimen):</strong> Periode di mana sumber daya alam mulai dikomersialkan (minyak, batubara). Namun, ini juga masa awal ditemukannya potensi Pembangkit Listrik Tenaga Air (PLTA) di Jawa, menjadikannya **pilar awal transisi energi modern**.</li>
                <li><strong>Pasca-Kemerdekaan hingga Orde Baru (Era Sentralisasi):</strong> Pembangunan infrastruktur listrik besar-besaran (PLN, PLTU). Energi menjadi **komoditas nasional yang terpusat**, namun meninggalkan tantangan elektrifikasi pedesaan dan pulau terpencil, yang kemudian melahirkan inisiatif energi terbarukan komunitas.</li>
                <li><strong>Era Reformasi dan Hijau (Era Desentralisasi):</strong> Mulai dikenalnya kembali **PLTMH, Biogas Skala Desa, dan PLTS** sebagai solusi desentralisasi. Inovasi ini sering kali didasarkan pada model komunitas yang mirip dengan kearifan lokal masa lalu (misalnya, pengelolaan sumber daya air bersama).</li>
            </ul>
            </div>
            
            <h4>Fakta Kunci:</h4>
            <p>Subak di Bali bukan hanya irigasi; ini adalah sistem manajemen energi hidrolik berkelanjutan yang telah berusia lebih dari 1000 tahun. Hal ini membuktikan bahwa Indonesia memiliki blueprint sosial untuk keberlanjutan energi.</p>
        `,
        images: [
            'https://energytracker.asia/wp-content/uploads/2022/04/tnc_CCUS_01_Reszd_3-1024x640.jpg',
            'https://tse2.mm.bing.net/th/id/OIP.CT3tOvcxuOCHnWR8jlGzsAHaDC?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
            'https://tse2.mm.bing.net/th/id/OIP.tN2Yc9PV9HZBQyK2fn-xVQHaD-?cb=ucfimg2&ucfimg=1&w=850&h=457&rs=1&pid=ImgDetMain&o=7&rm=3'
        ],
        streetView: null // Tidak ada Street View
    },

    peta: {
        title: "Peta Jejak Energi Lokal: Dari Kearifan Menuju Kemandirian",
        description: `
            <p><strong>Platform Geomapping dan Dokumentasi Komunitas:</strong> Fitur Peta Interaktif ini adalah inti visual dari Nusantara Energi. Kami tidak hanya memetakan lokasi geografis, tetapi juga mengaitkannya dengan kekayaan budaya dan inisiatif kemandirian energi yang telah berhasil diimplementasikan oleh masyarakat adat dan lokal di seluruh kepulauan Indonesia. Setiap titik fokus peta adalah sebuah kisah sukses yang menginspirasi.</p>
            
            <h4>Filosofi dan Studi Kasus Mendalam:</h4>
            <div style="padding-left: 20px;">
            <ul>
                <li><strong>Suku Baduy (Jawa Barat):</strong> Kearifan utama adalah **konsep <em>pikukuh</em>**, yaitu aturan adat yang melarang penggunaan listrik modern. <span style="color: #008f5d;">Arsitektur rumah panggung mereka (*sopan*) didesain secara pasif untuk memaksimalkan ventilasi alami, meminimalkan kebutuhan pendinginan, dan menggunakan cahaya matahari secara optimal</span>, menghasilkan efisiensi energi nol-bersih (Net-Zero Energy) tanpa teknologi modern. Filosofi ini mengajarkan bahwa energi paling lestari adalah energi yang tidak digunakan.</li>
                <li><strong>Kasepuhan Ciptagelar (Jawa Barat):</strong> Masyarakat ini mengelola sistem **Pembangkit Listrik Tenaga Mikro Hidro (PLTMH)** yang dibangun secara komunal. <span style="color: #008f5d;">Energi yang dihasilkan tidak dijual, melainkan diatur penggunaannya berdasarkan musyawarah adat</span>, yang menjamin ketersediaan listrik yang stabil dan adil. Hal ini merefleksikan prinsip *Kemandirian Pangan dan Energi* yang menjadi filosofi hidup mereka.</li>
                <li><strong>Desa Wae Rebo (Flores, NTT):</strong> <span style="color: #008f5d;">Penggunaan energi diatur dengan sangat ketat</span>, dengan fokus pada pengumpulan air hujan dan penggunaan biomassa kayu secara lestari, yang menunjukkan praktik sirkular dalam pengelolaan sumber daya alam. Rumah Mbaru Niang mereka juga merupakan karya arsitektur pasif yang luar biasa.</li>
            </ul>
            </div>
            
            <h4>Cara Kerja Interaktif:</h4>
            <p>Pengguna dapat melakukan <span style="color: #ffc107;">*zoom in*</span> hingga tingkat desa dan mengklik *hotspot* interaktif. Setiap titik lokasi akan memunculkan **dashboard ringkasan** yang menampilkan jenis energi terbarukan yang digunakan (misalnya, ⚡ PLTMH, ☀️ PLTS Komunal, 🔥 Biogas), kapasitas terpasang, dan **tautan ke dokumen PDF/Video Etnografi** yang berisi kisah lengkap dan rincian implementasi teknis. Fitur ini berfungsi sebagai *living archive* (arsip hidup) yang terus diperbarui.</p>
        `,
        images: [
            'https://cedsgreeb.org/wp-content/uploads/2024/11/image2-16.png',
            'https://iesr.or.id/wp-content/uploads/2020/09/Webp.net-compress-image-scaled.jpg',
            'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgKpPIklbvtlotqEDPqW99ZCKyVAgMjqKVGwt8w5UPF05SGWYhTW21mU6thiGN1Ib1Xa00r3w_I8_-p0gJp9w2akJDA60xkQ_ZKWU8np_3mzWE7i90iML9aDCikeIU7GWQRAsuOHZEyimbJg7hlLq4mR2eD9_GyiDO253wJ3qO4IAKjDd5Cgb87Yk6d/w400-h190/peta%20sda.PNG'
        ],
        streetView: null
    },
    
    karbon: {
        title: "Kalkulator Jejak Karbon Nusantara: Ukur Emisi, Pelajari Kearifan",
        description: `
            <p><strong>Aplikasi Kalkulasi yang Kontekstual:</strong> Kalkulator ini tidak hanya menghitung jejak karbon berdasarkan standar global, tetapi juga menyediakan perbandingan dengan *baseline* gaya hidup masyarakat adat tradisional yang secara historis memiliki jejak karbon mendekati nol. Hal ini membantu pengguna memvisualisasikan dampak gaya hidup modern.</p>
            
            <h4>Prinsip Kalkulasi:</h4>
            <p>Kalkulasi didasarkan pada tiga kategori utama: Transportasi, Konsumsi Listrik Rumah Tangga, dan Konsumsi Makanan (terutama daging merah). Kami menggunakan faktor emisi rata-rata Indonesia (misalnya, faktor emisi batubara per kWh).</p>
            
            <div id="carbon-calculator-box" class="carbon-calculator-box">
                <label for="transportasi">Jarak Tempuh Transportasi (km/minggu):</label>
                <input type="number" id="transportasi" value="50" min="0">
                <label for="listrik">Konsumsi Listrik (kWh/bulan):</label>
                <input type="number" id="listrik" value="100" min="0">
                <label for="daging">Konsumsi Daging Merah (kg/bulan):</label>
                <input type="number" id="daging" value="2" min="0" step="0.1">
                <button id="hitungKarbon">HITUNG JEJAK KARBON</button>
                <div id="hasilKarbon" style="display:none;"></div>
                <div id="keteranganKarbon" style="display:none;"></div>
            </div>
        `,
        images: [
            'https://tse1.mm.bing.net/th/id/OIP.hKZFk28ScDx3birRNiNG8QHaFj?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
            'https://eastborneo.my.id/wp-content/uploads/2023/06/1688129167634-750x475.jpg',
            'https://www.marketeers.com/_next/image/?url=https:%2F%2Froom.marketeers.com%2Fwp-content%2Fuploads%2F2024%2F06%2F1000029894.png&w=1920&q=75'
        ],
        streetView: null
    },
    
    ensiklopedia: {
        title: "Ensiklopedia Energi Adat: Kearifan Lokal yang Terbarukan",
        description: `
            <p><strong>Katalog Digital Interaktif:</strong> Ensiklopedia ini adalah repositori mendalam tentang praktik dan filosofi energi tradisional Indonesia. Dari pengelolaan hutan hingga arsitektur pasif, setiap entri disajikan dengan data etnografi, gambar, dan potensi aplikasinya dalam konteks modern.</p>
            
            <h4>Entri Populer:</h4>
            <ul>
                <li><strong>Arsitektur Rumah Adat:</strong> Rumah panggung (Batak, Bugis, dll.) didesain untuk **ventilasi silang alami** yang menghilangkan kebutuhan pendingin mekanis, memanfaatkan energi matahari secara optimal (pencahayaan alami), dan melindungi dari banjir/kelembapan.</li>
                <li><strong>Hutan Adat dan Biomassa:</strong> Komunitas Hutan Adat (seperti di Kalimantan dan Sumatra) memiliki sistem perizinan penebangan yang ketat (*Tembuku*), memastikan bahwa biomassa yang digunakan untuk memasak dan pemanas adalah **sumber daya terbarukan yang dikelola secara sirkular**.</li>
                <li><strong>Teknologi Pengeringan Surya:</strong> Metode tradisional pengeringan hasil pertanian dan garam (misalnya, di Madura) yang memanfaatkan energi matahari secara pasif dan efisien.</li>
            </ul>
        `,
        images: [
            'https://infoenergi.id/wp-content/uploads/2024/12/33677077976-plts.jpg',
            'https://tse2.mm.bing.net/th/id/OIP.U0muOHvL9iKs0r8s9SVtLQHaFj?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
            'https://tse1.mm.bing.net/th/id/OIP.gqQsC9RZnucFrYo6-l8F8gHaEL?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
        ],
        streetView: null
    },
    
    // Diperbarui dengan data Street View
    virtual: {
        title: "Jalur Adat Virtual 360°: Pengalaman Imersif Energi Lestari",
        description: `
            <p><strong>Eksplorasi Realitas Virtual (VR):</strong> Fitur ini menawarkan tur 360 derajat yang memungkinkan pengguna "mengunjungi" desa-desa mandiri energi atau situs kearifan lokal tanpa perlu bepergian. Tujuan utama adalah untuk mentransfer pengetahuan dan inspirasi melalui pengalaman langsung.</p>
            
            <h4>Destinasi Unggulan (Integrasi Street View):</h4>
            <p>Klik tombol detail untuk melihat pratinjau lokasi ini dalam tampilan 360° (memerlukan koneksi internet). Kami menyediakan data Google Street View/Photo Sphere untuk merasakan lanskap secara langsung:</p>
            <ul>
                <li><strong>Kasepuhan Ciptagelar (PLTMH Komunal):</strong> Lihat dari dekat bagaimana kincir air berfungsi.</li>
                <li><strong>Desa Sikka (PLTS Komunal):</strong> Saksikan instalasi panel surya skala besar.</li>
            </ul>
        `,
        images: [
            'https://bangazul.com/wp-content/uploads/2021/12/mikrohidro-100.jpg',
            'https://tse2.mm.bing.net/th/id/OIP.mtxKYYXhFrA-i1AoxM_uTAHaEK?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
            'https://1001indonesia.net/asset/2022/11/Tradisi-Sasi-1.jpg'
        ],
        // URL Street View/Photo Sphere (menggunakan contoh PLTMH Ciptagelar atau sekitarnya)
        // Format: 'https://www.google.com/maps/embed?pb=!1m11!1m3!1d15843.085816738914!2d106.56470000000001!3d-6.924299999999999!2m2!1f0!2f0!3m1!1z!2sKasepuhan+Ciptagelar!5e1!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid'
        // Karena kita tidak bisa mengakses kunci API, kita menggunakan placeholder yang realistis:
        streetView: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.916174526684!2d106.6345!3d-6.9038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnMTMuNyJTIDEwNsKwMzgnMTIuMCJF!5e1!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid' 
    }
    // ... Data featureData lainnya tetap sama
};

const wawasanData = {
    // ... Data wawasanData tetap sama
    grid: { 
        title: "Smart Grid & Integrasi IoT", 
        description: "<p>Jaringan listrik cerdas yang menggunakan teknologi komunikasi digital untuk mendeteksi dan bereaksi terhadap perubahan beban lokal. IoT (Internet of Things) memungkinkan perangkat konsumen berinteraksi dengan grid untuk manajemen energi yang lebih efisien.</p>", 
        images: ['https://tse3.mm.bing.net/th/id/OIP.QnmuCxhoCxOKe90TI1dX2QHaDz?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'],
        streetView: null 
    },
    h2: { 
        title: "Ekonomi Hidrogen Biru/Hijau", 
        description: "<p>Potensi Indonesia sebagai produsen hidrogen bersih masa depan. Hidrogen Hijau (Green Hydrogen) diproduksi melalui elektrolisis air menggunakan listrik dari EBT (Energi Baru Terbarukan). Hidrogen Biru (Blue Hydrogen) diproduksi dari gas alam, namun emisi $\\text{CO}_2$ yang dihasilkan ditangkap dan disimpan (CCS - Carbon Capture and Storage).</p>", 
        images: ['https://www.rishabheng.com/nitropack_static/eNcDVmJjDSYVHHjEtXBpZHMHyjUkXFci/assets/images/optimized/rev-090131d/www.rishabheng.com/wp-content/uploads/2023/07/Green-Hydrogen-Production.jpg'],
        streetView: null 
    },
    fusion: { 
        title: "Energi Fusi: Solusi Abadi", 
        description: "<p>Energi yang dihasilkan dari penggabungan atom ringan (seperti hidrogen) pada suhu sangat tinggi, meniru proses Matahari. Ini menjanjikan energi yang hampir tak terbatas, bersih, dan aman. Tantangan utamanya adalah mencapai *net energy gain* (energi yang dihasilkan melebihi energi yang dibutuhkan untuk memicu reaksi).</p>", 
        images: ['https://assets-global.website-files.com/62d577cf8d48796fc4c03527/649ab146cd000b916c012a19_thumbnail-fox%20fusn-01.jpg'],
        streetView: null 
    },
    ai: { 
        title: "AI & Energi Prediktif", 
        description: "<p>Penggunaan Kecerdasan Buatan (AI) untuk mengoptimalkan manajemen energi. AI dapat memprediksi pola konsumsi dan produksi EBT (yang fluktuatif seperti matahari dan angin), memungkinkan *smart grid* untuk menyeimbangkan beban secara *real-time* (Grid Self-Healing).</p>", 
        images: ['https://thumb.viva.id/vivawisata/665x374/2024/10/06/6701e7d71a3c5-ai-dan-energi_wisata.jpg'],
        streetView: null 
    }
};

const inovasiData = {
    // ... Data inovasiData tetap sama
    egs: { 
        title: "Geotermal Enhanced (EGS)", 
        description: "<p>Teknologi panas bumi non-tradisional yang memungkinkan ekstraksi panas di lokasi batuan panas kering yang sebelumnya tidak dapat dijangkau. Air disuntikkan ke dalam batuan panas untuk menghasilkan uap, meningkatkan potensi geotermal Indonesia.</p>", 
        images: ['https://www.energy.gov/sites/default/files/styles/full_article_width/public/2023-03/egs-v3-01.jpg?itok=KFovrx8f'],
        streetView: null 
    },
    perovskite: { 
        title: "Sel Surya Perovskite", 
        description: "<p>Generasi ketiga fotovoltaik. Perovskite adalah material kristal yang memiliki potensi efisiensi konversi cahaya-ke-listrik yang sangat tinggi dengan biaya produksi yang jauh lebih rendah dibandingkan silikon tradisional. Dapat dicetak di atas permukaan fleksibel.</p>", 
        images: ['https://id.dsnsolar.com/Content/upload/2021377093/202111060858036697336.jpg'],
        streetView: null 
    },
    bess: { 
        title: "BESS (Battery Energy Storage System)", 
        description: "<p>Sistem penyimpanan energi berskala besar yang berfungsi untuk menyimpan energi listrik yang dihasilkan dari EBT (misalnya, dari PLTS di siang hari) dan melepaskannya ke grid saat dibutuhkan (malam hari atau saat permintaan tinggi). Ini adalah kunci stabilitas grid dengan porsi EBT yang besar.</p>", 
        images: ['https://tse2.mm.bing.net/th/id/OIP.hiMPZ7RhcHeKwkQ_hRLNsAHaDb?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'],
        streetView: null 
    },
    wind: { 
        title: "Floating Wind Turbine", 
        description: "<p>Turbin angin lepas pantai yang dipasang pada pondasi mengambang, memungkinkannya dipasang di perairan yang sangat dalam di mana kecepatan angin jauh lebih tinggi dan stabil. Ini membuka potensi energi angin laut dalam di perairan Indonesia.</p>", 
        images: ['https://www.popsci.com/uploads/2023/03/08/X1-Wind-PivotBuoy-Project-operating-in-Canary-islands-scaled-1.jpg?auto=webp'],
        streetView: null 
    }
};

// Data Kuis (Dibiarkan sama)
const quizData = [
    // ... 15 soal kuis tetap sama
    {
        question: "Menurut kearifan lokal Baduy, prinsip adat apa yang melarang penggunaan listrik modern?",
        options: ["Pikukuh", "Subak", "Sopan", "Mbaru Niang"],
        answer: "Pikukuh"
    },
    {
        question: "Apa singkatan dari PLTMH yang sering digunakan oleh masyarakat adat di Jawa Barat?",
        options: ["Pembangkit Listrik Tenaga Mesin Hybrid", "Pembangkit Listrik Tenaga Mikro Hidro", "Pembangkit Listrik Tenaga Mineral Hutan", "Pembangkit Listrik Tenaga Matahari dan Hidrogen"],
        answer: "Pembangkit Listrik Tenaga Mikro Hidro"
    },
    {
        question: "BESS adalah singkatan untuk Battery Energy Storage System. Apa fungsi utamanya dalam jaringan listrik cerdas?",
        options: ["Mengukur konsumsi listrik rumah tangga", "Menyimpan energi berlebih dari EBT", "Menghitung jejak karbon individu", "Menciptakan reaktor fusi"],
        answer: "Menyimpan energi berlebih dari EBT"
    },
    {
        question: "Teknologi geotermal non-tradisional yang menyuntikkan fluida ke batuan panas kering disebut...",
        options: ["Geotermal Fisi (GF)", "Sel Surya Perovskite (SSP)", "Enhanced Geothermal System (EGS)", "Blue Hydrogen (BH2)"],
        answer: "Enhanced Geothermal System (EGS)"
    },
    {
        question: "Apa jenis material semikonduktor generasi baru yang menjanjikan efisiensi tinggi dan biaya produksi rendah untuk sel surya?",
        options: ["Silikon Monokristalin", "Kadmium Tellurida", "Perovskite", "Germanium"],
        answer: "Perovskite"
    },
    {
        question: "Hidrogen yang diproduksi menggunakan listrik dari sumber terbarukan (PLTS/PLTB) dikenal sebagai...",
        options: ["Hidrogen Biru", "Hidrogen Hitam", "Hidrogen Hijau", "Hidrogen Putih"],
        answer: "Hidrogen Hijau"
    },
    {
        question: "Apa tantangan utama yang dihadapi dalam mewujudkan Energi Fusi (meniru Matahari)?",
        options: ["Kurangnya bahan baku", "Mencapai net energy gain (energi yang dihasilkan > yang dibutuhkan)", "Biaya turbin yang mahal", "Sistem pendingin yang terlalu efisien"],
        answer: "Mencapai net energy gain (energi yang dihasilkan > yang dibutuhkan)"
    },
    {
        question: "Arsitektur rumah adat yang didesain untuk ventilasi silang alami disebut sebagai contoh kearifan...",
        options: ["Hutan Adat", "Energi Fisi", "Arsitektur Pasif", "Smart Grid"],
        answer: "Arsitektur Pasif"
    },
    {
        question: "Di era mana energi di Indonesia mulai menjadi 'komoditas nasional yang terpusat'?",
        options: ["Era Pra-Kolonial", "Masa Kolonial", "Pasca-Kemerdekaan hingga Orde Baru", "Era Reformasi dan Hijau"],
        answer: "Pasca-Kemerdekaan hingga Orde Baru"
    },
    {
        question: "Apa keunggulan Floating Wind Turbine dibandingkan turbin angin berbasis pondasi tetap?",
        options: ["Dapat dipasang di laut dangkal", "Dapat dipasang di laut dalam dengan angin yang lebih kuat", "Hanya menggunakan bahan baku darat", "Tidak menghasilkan listrik"],
        answer: "Dapat dipasang di laut dalam dengan angin yang lebih kuat"
    },
    {
        question: "Konsep *prosumer* (produsen sekaligus konsumen) dimungkinkan berkat teknologi...",
        options: ["Ensiklopedia Adat", "Jaringan Listrik Tradisional", "Smart Grid", "Floating Wind Turbine"],
        answer: "Smart Grid"
    },
    {
        question: "Apa yang dihitung oleh Kalkulator Jejak Karbon Nusantara?",
        options: ["Total konsumsi kayu bakar", "Emisi $\\text{CO}_2$ dari gaya hidup (transportasi, listrik, dll.)", "Efisiensi panel surya", "Suhu panas bumi"],
        answer: "Emisi $\\text{CO}_2$ dari gaya hidup (transportasi, listrik, dll.)"
    },
    {
        question: "Penggunaan AI untuk secara otomatis mendeteksi dan mengisolasi kegagalan dalam jaringan listrik disebut...",
        options: ["Load Shedding", "Grid Self-Healing", "Blackout Protocol", "Manual Repair"],
        answer: "Grid Self-Healing"
    },
    {
        question: "Sistem irigasi tradisional di Bali yang juga merupakan manajemen energi hidrolik adalah...",
        options: ["Tembuku", "Pikukuh", "Subak", "Subur"],
        answer: "Subak"
    },
    {
        question: "Salah satu fungsi BESS adalah *Time Shifting*. Apa maksudnya?",
        options: ["Mengubah waktu pengiriman barang", "Mengganti siang dengan malam", "Menyimpan energi saat murah (siang) dan mengeluarkannya saat mahal (malam)", "Mengatur jam kerja karyawan"],
        answer: "Menyimpan energi saat murah (siang) dan mengeluarkannya saat mahal (malam)"
    }
];

// Variabel Global Kuis
let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;

// Fungsi untuk mendapatkan ucapan selamat dinamis
function getGreeting() {
    const hour = new Date().getHours();
    let greeting = "";
    
    // Daftar sebutan unik
    const pagiSuffix = "Inovator Lestari!";
    const siangSuffix = "Pelopor Perubahan!";
    const soreSuffix = "Penjaga Kearifan!";
    const malamSuffix = "Penggali Jejak Masa Depan!";

    if (hour >= 4 && hour < 11) {
        greeting = `Selamat Pagi ${pagiSuffix} ☀️`;
    } else if (hour >= 11 && hour < 15) {
        greeting = `Selamat Siang ${siangSuffix} 🌍`;
    } else if (hour >= 15 && hour < 18) {
        greeting = `Selamat Sore ${soreSuffix} 🌅`;
    } else {
        greeting = `Selamat Malam ${malamSuffix} 🌌`;
    }
    return greeting;
}

// --- Fungsi Pengelolaan Alur Pop-up Awal ---
function initializePopups() {
    const welcomePopup = document.getElementById('welcome-popup');
    const loadingPopup = document.getElementById('loading-popup');
    
    // Step 1: Welcome Popup muncul
    welcomePopup.style.display = 'flex';
    
    setTimeout(() => {
        // Step 2: Welcome Popup hilang, Loading Popup muncul
        welcomePopup.style.opacity = '0';
        welcomePopup.style.visibility = 'hidden';
        
        loadingPopup.style.display = 'flex';
        
        setTimeout(() => {
            // Step 3: Loading Popup hilang, Video Intro muncul
            loadingPopup.style.opacity = '0';
            loadingPopup.style.visibility = 'hidden';
            
            // JEDA ANIMASI - 500ms agar loading benar-benar hilang sebelum modal video muncul
            setTimeout(() => {
                document.getElementById('video-intro-modal').style.display = 'block';
                
                // Tampilkan konten utama setelah semua pop-up selesai/diskip
                document.getElementById('greeting-text').textContent = getGreeting();
                setupAppCore(); // Panggil setup core di sini

            }, 500); 

        }, 3000); // Waktu Loading Kubus 3D: 3 detik
        
    }, 5000); // Waktu Welcome Popup: 5 detik
}

function closeVideoIntro() {
    const videoIntroModal = document.getElementById('video-intro-modal');
    videoIntroModal.style.display = 'none';
    
    // Hentikan video (jika ada) untuk menghemat sumber daya
    const iframe = document.querySelector('#video-intro-modal iframe');
    if (iframe) {
        // Cara umum untuk menghentikan pemutaran video iframe YouTube
        const src = iframe.src;
        iframe.src = src; 
    }
}


// Fungsi Utama Inisialisasi Aplikasi (setelah pop-up selesai)
function setupAppCore() {
    // 1. Setup Modal Handlers
    const featureModal = document.getElementById('feature-modal');
    const quizModal = document.getElementById('quiz-modal');
    
    // Tombol Tutup Modal Fitur & Kuis
    document.querySelector('.close-button').onclick = () => featureModal.style.display = 'none';
    document.querySelector('.close-button-quiz').onclick = () => quizModal.style.display = 'none';
    
    // **PERBAIKAN FUNGSI TOMBOL VIDEO INTRO**
    document.querySelector('.close-button-video').onclick = closeVideoIntro; // Tombol Silang 'x'
    document.querySelector('.skip-intro-btn').onclick = closeVideoIntro; // Tombol CTA 'SKIP INTRO'
    
    // Tutup saat klik di luar modal
    window.onclick = function(event) {
        if (event.target == featureModal) {
            featureModal.style.display = 'none';
        }
        if (event.target == quizModal) {
            quizModal.style.display = 'none';
        }
        // Tidak perlu cek videoIntroModal di sini karena sudah ditutup oleh tombol di dalamnya
    }

    // 2. Setup Card Listeners
    setupCardListeners('.feature-card', featureData, 'data-feature');
    setupCardListeners('.wawasan-card', wawasanData, 'data-wawasan');
    setupCardListeners('.inovasi-card', inovasiData, 'data-inovasi');

    // 3. Setup Quiz Listener
    document.querySelector('.start-quiz-btn').addEventListener('click', startQuiz);
}

document.addEventListener('DOMContentLoaded', function() {
    // Memulai alur pop-up
    initializePopups();
});


// --- Fungsi Umum Penanganan Modal ---
function setupCardListeners(selector, dataStore, dataAttribute) {
    document.querySelectorAll(selector).forEach(card => {
        // Menemukan tombol yang relevan di dalam card (expand-btn, expand-btn-wawasan, atau expand-btn-inovasi)
        const button = card.querySelector('.expand-btn') || card.querySelector('.expand-btn-wawasan') || card.querySelector('.expand-btn-inovasi');
        
        if (button) {
             button.addEventListener('click', () => {
                const id = card.getAttribute(dataAttribute);
                const data = dataStore[id];
                
                showFeatureModal(data, id);
            });
        }
    });
}

function showFeatureModal(data, id) {
    const modal = document.getElementById('feature-modal');
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-description').innerHTML = data.description;
    
    // Hapus konten galeri lama
    const gallery = document.getElementById('image-gallery');
    gallery.innerHTML = ''; 
    
    // Isi galeri baru
    data.images.forEach(url => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        const img = document.createElement('img');
        img.src = url;
        img.alt = data.title;
        item.appendChild(img);
        gallery.appendChild(item);
    });

    // Setup Street View (Khusus ID 'virtual')
    const streetViewContainer = document.getElementById('street-view-container');
    const streetViewIframe = document.getElementById('street-view-iframe');
    
    if (id === 'virtual' && data.streetView) {
        // Menggunakan URL placeholder yang mengandung info 360 view
        streetViewIframe.src = `https://www.google.com/maps/embed/v1/streetview?key=YOUR_API_KEY&pano=${data.streetView}`; 
        streetViewContainer.style.display = 'block';
    } else {
        streetViewContainer.style.display = 'none';
    }

    // Setup Kalkulator Karbon (Khusus ID 'karbon')
    const carbonBox = document.getElementById('carbon-calculator-box');
    if (id === 'karbon' && carbonBox) {
        carbonBox.style.display = 'block';
        setupCarbonCalculator();
    } else if (carbonBox) {
        carbonBox.style.display = 'none';
    }

    modal.style.display = 'block';
}

// --- Fungsi Khusus Kalkulator Karbon (Dibiarkan sama) ---
function setupCarbonCalculator() {
    const hitungBtn = document.getElementById('hitungKarbon');
    const resultDiv = document.getElementById('hasilKarbon');
    const descDiv = document.getElementById('keteranganKarbon');
    
    hitungBtn.onclick = () => {
        const transportasi = parseFloat(document.getElementById('transportasi').value) || 0;
        const listrik = parseFloat(document.getElementById('listrik').value) || 0;
        const daging = parseFloat(document.getElementById('daging').value) || 0;

        // Faktor Emisi (Contoh kasar: kg CO2e)
        const COEF_TRANS = 0.15; // kg CO2e per km
        const COEF_LISTRIK = 0.8; // kg CO2e per kWh (tinggi karena mayoritas batubara)
        const COEF_DAGING = 15; // kg CO2e per kg (daging merah)

        const totalKarbon = (transportasi * COEF_TRANS * 4) + (listrik * COEF_LISTRIK) + (daging * COEF_DAGING); 

        resultDiv.innerHTML = `<strong>Jejak Karbon Bulanan Anda:</strong> ${totalKarbon.toFixed(2)} kg $\\text{CO}_2$ e`;
        resultDiv.style.display = 'block';
        descDiv.style.display = 'block';
        descDiv.innerHTML = getCarbonDescription(totalKarbon);
    };
}

function getCarbonDescription(karbon) {
    if (karbon < 100) {
        return "Anda telah mencapai level 'Nusantara Zero' - Jejak Karbon Anda sangat rendah, sebanding dengan gaya hidup adat yang lestari!";
    } else if (karbon < 300) {
        return "Jejak Karbon Anda tergolong baik! Anda sudah berupaya signifikan menuju gaya hidup ramah lingkungan.";
    } else if (karbon < 600) {
        return "Jejak Karbon Anda berada di batas rata-rata. Ada peluang besar untuk pengurangan emisi di sektor konsumsi dan transportasi.";
    } else {
        return "Jejak Karbon Anda tergolong tinggi. Pertimbangkan untuk mengurangi konsumsi daging, beralih ke transportasi publik/sepeda, dan menghemat listrik.";
    }
}

// --- Logika Kuis (Dibiarkan sama) ---
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startQuiz() {
    shuffle(quizData);
    currentQuiz = quizData.slice(0, 15); 
    currentQuestionIndex = 0;
    score = 0;
    
    document.getElementById('quiz-result').style.display = 'none';
    document.querySelector('.start-quiz-btn').style.display = 'none';
    
    document.getElementById('quiz-modal').style.display = 'block';
    
    showQuestion();
}

function showQuestion() {
    const quizDisplay = document.getElementById('quiz-display');
    quizDisplay.innerHTML = '';
    
    if (currentQuestionIndex >= currentQuiz.length) {
        showQuizResult();
        return;
    }
    
    const questionData = currentQuiz[currentQuestionIndex];
    
    const questionBox = document.createElement('div');
    questionBox.className = 'question-box';
    
    const questionP = document.createElement('p');
    questionP.textContent = `Soal ${currentQuestionIndex + 1} dari 15: ${questionData.question}`;
    questionBox.appendChild(questionP);
    
    questionData.options.forEach(option => {
        const optionButton = document.createElement('button');
        optionButton.className = 'answer-option';
        optionButton.textContent = option;
        optionButton.setAttribute('data-answer', option);
        optionButton.onclick = () => checkAnswer(option, questionData.answer, optionButton);
        questionBox.appendChild(optionButton);
    });
    
    quizDisplay.appendChild(questionBox);
}

function checkAnswer(selectedOption, correctAnswer, clickedButton) {
    document.querySelectorAll('.answer-option').forEach(btn => {
        btn.onclick = null;
    });

    if (selectedOption === correctAnswer) {
        score++;
        clickedButton.classList.add('correct');
    } else {
        clickedButton.classList.add('incorrect');
        document.querySelectorAll('.answer-option').forEach(btn => {
            if (btn.getAttribute('data-answer') === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 1500); 
}

function showQuizResult() {
    document.getElementById('quiz-modal').style.display = 'none';
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    
    const percentage = (score / 15) * 100;
    let motivasi = "";
    
    if (score === 15) {
        motivasi = "Anda adalah **Pakar Energi Sejati!** Pengetahuan Anda adalah kekuatan yang akan menggerakkan roda keberlanjutan. Teruslah menjadi pelopor, masa depan Nusantara ada di tangan Anda.";
    } else if (score >= 10) {
        motivasi = "Anda memiliki **Fondasi Pengetahuan yang Kuat!** Setiap jawaban benar adalah langkah menuju perubahan. Ingatlah, perjalanan seribu mil dimulai dari satu langkah. Jangan pernah berhenti belajar dan bertindak!";
    } else if (score >= 5) {
        motivasi = "Anda berada di **Jalur yang Tepat** untuk menjadi seorang inovator. Ambillah ini sebagai panggilan untuk menjelajahi wawasan lebih dalam. Rasa ingin tahu Anda adalah bahan bakar terbarukan yang paling kuat!";
    } else {
        motivasi = "Setiap ahli pernah menjadi pemula. Kegagalan hari ini adalah data berharga untuk kesuksesan besok. **Bakar Semangat Juang Anda**, jelajahi lagi materi, dan kembali untuk menaklukkan kuis ini!";
    }
    
    resultDiv.innerHTML = `
        <h3>🎉 Kuis Selesai!</h3>
        <p>Skor Akhir Anda: <strong>${score} / 15</strong> ( ${percentage.toFixed(1)}% )</p>
        <p class="motivasi">${motivasi}</p>
        <button class="start-quiz-btn" style="display: block; margin-top: 30px;">COBA KUIS LAGI</button>
    `;

    document.querySelector('.start-quiz-btn').onclick = startQuiz;
}