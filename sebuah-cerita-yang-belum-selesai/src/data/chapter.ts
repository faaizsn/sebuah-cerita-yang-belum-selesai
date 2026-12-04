export interface Section {
  id: string;
  /** Label kecil di atas judul, mis. "BAB 20" atau "EPILOG" */
  label: string;
  /** Judul bab tanpa label */
  title: string;
  /** Setiap item adalah satu paragraf naskah, dipertahankan persis seperti aslinya */
  paragraphs: string[];
}

export const BOOK_TITLE = 'SEBUAH CERITA YANG BELUM SELESAI';
export const CHAPTER_LABEL = 'CHAPTER IV';
export const CHAPTER_TITLE = 'PADA AKHIRNYA, KITA KEMBALI MENJADI TEMAN';
export const CHAPTER_SUBTITLE =
  'Tentang Pertemuan yang Dinantikan, Dua Bulan yang Berarti, dan Belajar Melepaskan Harapan.';
export const STORY_DATE = '1 Oktober – 2 Desember 2026';

export const SECTIONS: Section[] = [
  {
    id: 'bab-20',
    label: 'BAB 20',
    title: 'Pertemuan yang Harus Tertunda',
    paragraphs: [
      'Setelah sekian lama hanya saling mengenal melalui percakapan dan layar ponsel, akhirnya kesempatan untuk bertemu Linda secara langsung benar-benar datang.',
      'Sebelumnya, aku sudah merencanakan bahwa kami akan bertemu pada tanggal 29 November 2026. Sebuah tanggal yang cukup kutunggu-tunggu, karena ada begitu banyak hal yang ingin kuceritakan kepadanya.',
      'Aku ingin bercerita tentang momen wisudaku, bagaimana rasanya mengenakan toga, bagaimana suasana selama acara berlangsung, segala keseruan dan kebahagiaan yang kurasakan, serta berbagai cerita lain yang selama ini hanya bisa kusampaikan melalui pesan.',
      'Rasanya menyenangkan membayangkan bahwa kali ini aku tidak hanya mengetik cerita panjang di layar ponsel, tetapi bisa menceritakannya secara langsung sambil melihat ekspresinya.',
      'Namun, ternyata tidak semua rencana berjalan sesuai dengan apa yang sudah kita bayangkan.',
      'Hari itu, hujan turun begitu lebat di desaku. Keadaan membuat rencana pertemuan kami harus diubah. Waktu yang sebelumnya sudah dinantikan akhirnya terpaksa ditunda.',
      'Aku tahu, perubahan rencana itu mungkin sedikit membuat Linda bete. Apalagi, kami sudah sama-sama memiliki bayangan tentang pertemuan tersebut.',
      'Ada sedikit rasa kecewa, tentu saja. Namun, terkadang keadaan memang tidak bisa dipaksakan mengikuti keinginan kita.',
      'Lucunya, pertemuan yang selama ini kubayangkan akan berlangsung dengan rencana yang matang justru akhirnya terjadi melalui sebuah ajakan sederhana keesokan harinya.',
    ],
  },
  {
    id: 'bab-21',
    label: 'BAB 21',
    title: 'Pertemuan Pertama di Mixue Kajen',
    paragraphs: [
      'Keesokan harinya, sore itu, keponakanku, Aya, meminta es krim. Aku pun mengajaknya pergi bersama adik perempuanku.',
      'Kebetulan, aku juga masih ingin sedikit mengobati rasa kecewa karena rencana pertemuan sehari sebelumnya tidak jadi terlaksana.',
      'Akhirnya, kami pergi ke Mixue Kajen.',
      'Saat sedang berada di sana, aku terpikir untuk menghubungi Linda. Aku pun menawarinya, kalau memang tidak sedang sibuk, dia bisa menyusul ke Mixue.',
      'Ajakan itu sebenarnya sederhana saja. Tidak ada persiapan khusus, tidak ada rencana panjang. Namun, ternyata dari situlah pertemuan pertama kami benar-benar terjadi.',
      'Jujur saja, ada satu hal yang langsung terlintas dalam pikiranku ketika melihatnya secara langsung.',
      'Ternyata Linda lebih cantik daripada foto-foto di story yang selama ini sering kulihat dan sesekali kuberi like.',
      'Haha.',
      'Rasanya berbeda ketika seseorang yang selama ini hanya kita lihat melalui layar ponsel akhirnya berdiri tepat di hadapan kita.',
      'Namun, suasana awal pertemuan itu ternyata tidak semulus yang kubayangkan. Kami masih terlihat cukup canggung. Aku mencoba mengajaknya mengobrol, membuka percakapan, dan mencairkan suasana seperti biasanya.',
      'Tetapi, sepertinya dia masih belum terlalu berani menatapku.',
      'Bahkan, ada satu kejadian lucu yang sampai sekarang masih bisa membuatku tertawa ketika mengingatnya. Dia sampai harus menghadap ke arah tembok.',
      'Entah karena malu, gugup, atau memang masih belum terbiasa bertemu secara langsung, yang jelas suasana sore itu terasa cukup menggemaskan.',
      'Aku sendiri berusaha bersikap biasa saja, meskipun sebenarnya ada rasa senang yang sulit dijelaskan. Bagaimana tidak? Orang yang selama ini hanya hadir dalam percakapan akhirnya benar-benar ada di hadapanku.',
      'Sayangnya, pertemuan pertama itu tidak berlangsung lama. Linda memang tidak diperbolehkan berada di luar terlalu lama oleh ibunya, sehingga akhirnya dia harus pulang lebih awal.',
      'Tidak banyak hal yang sempat kami bicarakan. Tidak ada cerita panjang seperti yang sudah kubayangkan sebelumnya.',
      'Namun, setidaknya satu hal sudah terjadi: kami akhirnya bertemu.',
      'Dan ternyata, sebuah pertemuan sederhana pun bisa menjadi kenangan yang cukup berarti.',
    ],
  },
  {
    id: 'bab-22',
    label: 'BAB 22',
    title: 'Sebelum Kembali ke Semarang',
    paragraphs: [
      'Setelah pertemuan singkat di Mixue Kajen itu, barulah kami mulai merencanakan pertemuan berikutnya. Kali ini, kami ingin bertemu berdua saja.',
      'Sebab, waktuku di kampung juga tidak terlalu lama. Setelah momen wisuda dan beberapa urusan selesai, aku harus kembali ke Semarang.',
      'Sebenarnya, Linda sempat ingin bermain ke rumahku sebelum aku berangkat. Aku pun tentu senang jika dia bisa datang.',
      'Namun, saat itu sedang musim hujan. Selain itu, akses menuju rumahku cukup menanjak karena berada di daerah dataran yang lebih tinggi.',
      'Bukan berarti aku tidak ingin dia datang. Justru aku tidak ingin dia sampai harus repot-repot menempuh perjalanan ke daerah atas, apalagi jika harus pergi sendirian dengan kondisi cuaca yang kurang mendukung.',
      'Karena itu, aku mencoba memberikan alternatif lain.',
      'Aku merekomendasikan salah satu film yang memang sudah masuk dalam daftar film yang ingin dia tonton.',
      'Akhirnya, kami sepakat untuk menonton film bersama.',
      'Sebuah rencana sederhana, tetapi cukup membuatku senang. Sebab, setelah pertemuan pertama yang berlangsung singkat dan penuh kecanggungan, akhirnya ada kesempatan untuk menghabiskan waktu berdua.',
      'Mungkin inilah salah satu hal yang sebelumnya hanya bisa kubayangkan ketika kami masih sebatas saling berkirim pesan.',
    ],
  },
  {
    id: 'bab-23',
    label: 'BAB 23',
    title: 'Dua Kursi di SAMS Studio Kesesi',
    paragraphs: [
      'Selasa, 1 Desember 2026, sore hari.',
      'Akhirnya, rencana kami untuk bertemu berdua benar-benar terlaksana.',
      'Kami bertemu di SAMS Studio Kesesi untuk menonton film Hamka: Awal Mula.',
      'Awalnya, aku membayangkan suasana menonton seperti biasanya. Ada beberapa penonton lain, mungkin suasananya cukup ramai, dan kami tinggal menikmati film yang sedang diputar.',
      'Namun, ternyata ada sesuatu yang cukup mengejutkan.',
      'Penontonnya hanya dua orang.',
      'Aku dan Linda.',
      'Rasanya seperti menyewa private studio. Haha.',
      'Sebuah pengalaman baru yang sebelumnya tidak pernah kubayangkan. Di dalam studio itu, hanya ada kami berdua yang duduk berdampingan di kursi E2 dan E3.',
      'Akhirnya, setelah sekian lama hanya saling mengenal melalui percakapan, kami benar-benar duduk bersebelahan dan menikmati sebuah film bersama.',
      'Selama film berlangsung, sesekali aku memperhatikan Linda. Dari apa yang kulihat, sepertinya dia cukup bahagia menikmati momen tersebut.',
      'Meski begitu, aku masih bisa merasakan kecanggungannya. Mungkin karena ini memang pengalaman yang baru bagi kami. Walaupun dahulu kami sudah pernah saling mengenal, bertemu kembali setelah sekian lama tentu menghadirkan suasana yang berbeda.',
      'Ada hal-hal yang ternyata membutuhkan waktu agar bisa terasa lebih natural ketika dilakukan secara langsung.',
      'Satu hal yang cukup kuingat adalah suhu AC studio yang terasa begitu dingin. Linda terlihat kedinginan.',
      'Akhirnya, aku melepas jaketku dan memberikannya agar bisa digunakan untuk menutupi kakinya supaya tidak terlalu kedinginan.',
      'Sebenarnya, ada keinginan sederhana dalam diriku untuk menunjukkan perhatian lebih. Ingin rasanya mengusap atau menepuk-nepuknya pelan agar dia merasa lebih nyaman.',
      'Namun, aku sadar bahwa ada batasan yang tetap harus kuhargai. Meskipun ada keinginan untuk melakukan hal-hal kecil seperti itu, aku tidak ingin bersikap lancang atau membuatnya merasa tidak nyaman.',
      'Dan lucunya, selama menonton film, kami justru beberapa kali tertawa bersama.',
      'Padahal, film yang sedang kami tonton seharusnya menghadirkan suasana yang sedikit mellow. Namun, entah mengapa, ada saja hal yang membuat kami tertawa.',
      'Alih-alih sepenuhnya fokus pada film, terkadang perhatian kami justru teralihkan oleh momen-momen kecil di antara kami.',
      'Mungkin memang seperti itu rasanya ketika akhirnya bertemu dengan seseorang yang selama ini hanya hadir melalui cerita dan percakapan.',
      'Bukan hanya filmnya yang menjadi kenangan, tetapi juga segala hal sederhana yang terjadi selama kami duduk bersebelahan.',
    ],
  },
  {
    id: 'bab-24',
    label: 'BAB 24',
    title: 'Percakapan Sebelum Pulang',
    paragraphs: [
      'Film selesai ketika hari masih sore, sekitar pukul 17.50 WIB.',
      'Mengingat keesokan harinya aku harus kembali berangkat ke Semarang, sebenarnya waktu yang kami miliki tidak terlalu banyak.',
      'Namun, sepertinya Linda juga belum ingin langsung pulang.',
      'Akhirnya, aku mengajaknya berbincang sebentar di salah satu kafe di sekitar sana.',
      'Suasananya mulai terasa lebih nyaman dibandingkan pertemuan pertama kami. Linda sudah mulai berani menatapku ketika berbicara. Aku pun bisa mengobrol dengannya dengan lebih leluasa.',
      'Ada banyak hal yang akhirnya bisa kami ceritakan secara langsung.',
      'Aku mulai bercerita tentang momen wisudaku. Tentang bagaimana rasanya menjalani seluruh rangkaian acara, suasana yang begitu ramai, kebahagiaan yang kurasakan, dan berbagai hal yang sebelumnya sudah tidak sabar ingin kuceritakan kepadanya.',
      'Aku juga bercerita tentang rencana setelah lulus, termasuk keinginanku untuk melanjutkan pendidikan ke jenjang S2.',
      'Bagiku, ada kebahagiaan tersendiri ketika akhirnya bisa menceritakan pencapaian dan rencana masa depan kepada seseorang yang selama ini menjadi bagian dari cerita hari-hariku.',
      'Begitu pula dengan Linda.',
      'Dia juga bercerita tentang dirinya, termasuk tentang keadaan masa lalunya yang ternyata memang belum benar-benar selesai.',
      'Percakapan sore itu terasa berbeda dari komunikasi kami sebelumnya. Kali ini, kami bisa berbicara secara langsung, saling mendengarkan, dan memahami hal-hal yang mungkin lebih sulit disampaikan hanya melalui pesan.',
      'Namun, di tengah percakapan tersebut, ada satu hal yang akhirnya ingin kusampaikan kepadanya.',
    ],
  },
  {
    id: 'bab-25',
    label: 'BAB 25',
    title: 'Aku Tidak Ingin Menjadi Beban',
    paragraphs: [
      'Semakin lama mengenal Linda, semakin aku memahami bahwa ada hal-hal dalam hidupnya yang belum selesai.',
      'Di satu sisi, ada aku yang hadir dengan perasaan baru, membawa harapan, dan ingin mengenalnya lebih jauh. Namun, di sisi lain, ada seseorang dari masa lalunya yang ternyata masih memiliki tempat dalam perjalanan hidupnya.',
      'Aku mulai berpikir, jangan-jangan kehadiranku justru membuatnya berada dalam posisi yang tidak mudah.',
      'Aku tidak ingin Linda harus memilih hanya karena merasa tidak enak kepadaku. Aku tidak ingin dia mengambil keputusan karena takut menyakiti perasaanku, sementara hatinya sendiri mungkin masih memiliki sesuatu yang perlu diselesaikan.',
      'Karena itu, aku mencoba untuk lebih tegas terhadap diriku sendiri.',
      'Aku ingin memberikan ruang kepadanya untuk menentukan pilihannya sendiri. Jika memang masih ada kesempatan untuk memperbaiki hubungan dengan seseorang dari masa lalunya, terlebih jika hubungan itu memang bisa dibawa menuju arah yang lebih serius, maka selesaikanlah terlebih dahulu.',
      'Aku tidak ingin menjadi seseorang yang hadir dengan cara merebut kebahagiaan pria lain.',
      'Bagiku, seorang lelaki juga harus tahu bagaimana menghargai hubungan dan perasaan orang lain. Tidak semua hal harus dimenangkan. Tidak semua harapan harus dipaksakan menjadi kenyataan.',
      'Aku hanya berharap, selama dua bulan ini, kehadiranku bisa menjadi obat bagi kesepian yang pernah dia rasakan, bukan justru menjadi beban baru yang harus dia pikirkan.',
      'Aku ingin dia mengingat kehadiranku sebagai sesuatu yang pernah membuat hari-harinya sedikit lebih berwarna, bukan sebagai seseorang yang membuatnya merasa bersalah karena belum bisa membalas perasaan.',
      'Ada satu hal lagi yang ingin kusampaikan: Linda tidak harus terus memikirkan bagaimana perasaanku ketika menentukan jalan hidupnya.',
      'Aku memang memiliki perasaan. Aku memang pernah berharap lebih. Namun, aku juga bertanggung jawab atas perasaanku sendiri.',
      'Dia berhak menentukan kebahagiaannya tanpa harus merasa terbebani oleh harapanku.',
      'Jika memang jalannya kembali kepada seseorang dari masa lalunya, aku berharap mereka bisa memperbaiki apa yang pernah rusak dan menemukan keseriusan yang selama ini diharapkan.',
      'Sementara itu, aku juga harus kembali melanjutkan kehidupanku, mengejar rencana-rencana yang sudah kususun, dan tidak membiarkan perasaanku menghentikan langkah yang seharusnya tetap berjalan.',
      'Mungkin inilah bentuk kedewasaan yang harus kupelajari: menyayangi tanpa memaksa, peduli tanpa membebani, dan berani mundur tanpa harus membenci.',
    ],
  },
  {
    id: 'bab-26',
    label: 'BAB 26',
    title: 'Benar-Benar Teman',
    paragraphs: [
      'Pada akhirnya, aku ingin kembali menempatkan hubungan kami sebagaimana mestinya.',
      'Teman.',
      'Bukan teman yang diam-diam menunggu dipilih. Bukan teman yang terus menyimpan harapan agar suatu hari keadaan berubah. Bukan pula teman yang memberikan perhatian dengan maksud agar perasaannya dibalas.',
      'Aku ingin belajar menjadi teman yang benar-benar teman.',
      'Jika suatu hari kami kembali berbincang, semoga tidak ada tuntutan tersembunyi di balik percakapan itu. Jika dia ingin bercerita, aku bisa mendengarkan sebagaimana seorang teman. Jika dia sedang bahagia, aku bisa ikut senang tanpa harus merasa bahwa kebahagiaannya seharusnya menjadi milikku.',
      'Tentu, aku tidak akan berpura-pura bahwa semua perasaanku bisa hilang begitu saja.',
      'Dua bulan bukan waktu yang panjang, tetapi cukup untuk membuat seseorang memiliki tempat tersendiri dalam ingatan. Ada banyak hal kecil yang mungkin terlihat biasa bagi orang lain, tetapi memiliki arti tersendiri bagiku.',
      'Namun, aku tidak ingin terus menjadikan perasaan itu sebagai alasan untuk berharap lebih jauh.',
      'Aku juga harus menghargai diriku sendiri. Tidak seharusnya aku terus berada dalam posisi menunggu sebuah kepastian yang memang belum bisa diberikan. Linda berhak menentukan pilihannya, dan aku pun berhak melanjutkan hidup tanpa menggantungkan kebahagiaanku pada keputusan seseorang.',
      'Jadi, untuk sekarang, biarlah semuanya berjalan sebagaimana mestinya.',
      'Tidak perlu ada janji yang belum tentu bisa ditepati. Tidak perlu ada harapan yang membuat salah satu dari kami merasa terbebani.',
      'Cukup menjadi teman.',
      'Benar-benar teman.',
    ],
  },
  {
    id: 'epilog',
    label: 'EPILOG',
    title: 'Dua Bulan yang Akan Tetap Menjadi Cerita',
    paragraphs: [
      'Jika harus melihat kembali perjalanan ini, rasanya cukup banyak hal yang sudah terjadi.',
      'Semuanya bermula dari komunikasi yang kembali terjalin pada 1 Oktober 2026. Dari percakapan sederhana, saling bertukar cerita, mulai mengenal kembali satu sama lain, tumbuhnya perasaan, keberanian untuk mengungkapkan isi hati, hingga akhirnya kami benar-benar bertemu secara langsung.',
      'Ada banyak hal yang sebelumnya hanya kubayangkan.',
      'Ada kebahagiaan kecil yang akhirnya bisa kurasakan. Ada kecanggungan yang sekarang justru menjadi kenangan lucu. Ada percakapan yang membuatku semakin mengenalnya, sekaligus membuatku memahami bahwa kehidupan tidak selalu berjalan sesuai dengan harapan.',
      'Dua bulan ini mungkin bukan perjalanan yang panjang. Namun, aku bersyukur pernah melewatinya.',
      'Terima kasih, Linda.',
      'Terima kasih sudah hadir kembali dalam kehidupanku. Terima kasih sudah menerima kehadiranku, meluangkan waktu, berbagi cerita, dan memberiku kesempatan untuk mengenalmu dengan cara yang berbeda.',
      'Aku berharap kehadiranku selama ini bisa menjadi obat bagi kesepianmu, bukan menjadi beban yang membuatmu harus memikirkan perasaanku setiap kali ingin menentukan pilihan.',
      'Jika memang kebahagiaanmu ada bersama seseorang dari masa lalumu, semoga kalian bisa memperbaiki hubungan itu dan menemukan keseriusan yang selama ini diharapkan.',
      'Aku tidak ingin menjadi penghalang bagi kebahagiaan siapa pun.',
      'Dan untuk diriku sendiri, terima kasih karena sudah berani mencoba. Terima kasih karena sudah berani jujur terhadap perasaan, sudah memberikan kesempatan kepada diri sendiri untuk berharap, dan sekarang sedang belajar menerima bahwa tidak semua orang yang kita harapkan akan berjalan bersama kita sampai akhir.',
      'Aku tidak tahu apakah suatu hari nanti cerita ini akan memiliki halaman baru atau benar-benar berhenti sampai di sini.',
      'Namun, untuk saat ini, aku memilih untuk tidak lagi menunggu sesuatu yang belum pasti.',
      'Aku akan kembali melanjutkan langkahku, mengejar mimpi-mimpi yang masih menunggu untuk diwujudkan, dan membiarkan Linda menentukan kebahagiaannya sendiri.',
      'Bukan karena aku tidak pernah berharap untuk memilikinya, melainkan karena aku mulai memahami bahwa perasaan yang tulus juga harus disertai dengan sikap yang dewasa.',
      'Mungkin, memang ada orang-orang yang hadir bukan untuk kita miliki selamanya. Ada yang datang untuk memberikan warna, mengajarkan sesuatu, lalu meninggalkan kenangan yang akan selalu kita ingat.',
      'Dan mungkin, Linda adalah salah satu bagian dari perjalanan itu.',
      'Dua bulan ini telah memberiku sebuah cerita. Bukan cerita tentang bagaimana akhirnya aku mendapatkan seseorang, tetapi tentang bagaimana aku belajar menyayangi, menghargai pilihan, dan melepaskan harapan tanpa harus menghapus kenangan.',
      'Untuk Linda, semoga kamu bahagia dengan pilihanmu.',
      'Dan untuk kita, semoga pertemanan ini benar-benar bisa menjadi pertemanan. Tanpa tuntutan, tanpa harapan tersembunyi, dan tanpa harus saling merasa bersalah.',
      'Sampai di sini, aku menutup cerita dua bulan ini. Bukan dengan kebencian, bukan pula dengan penyesalan, tetapi dengan rasa terima kasih.',
      'Sebab, pada akhirnya, aku pernah berharap menjadi seseorang yang istimewa dalam hidupmu. Namun, jika tempat terbaikku ternyata hanya sebagai teman, aku akan belajar menerima itu dengan lapang.',
    ],
  },
];

export const CLOSING_QUOTE =
  'Aku pernah berharap menjadi seseorang yang istimewa dalam hidupmu. Namun, jika tempat terbaikku ternyata hanya sebagai teman, aku akan belajar menerima itu dengan lapang.';

export const CLOSING_SIGNATURE =
  'Seseorang yang pernah berharap lebih, tetapi akhirnya memilih untuk menghargai pilihan dan melanjutkan hidupnya sendiri.';
