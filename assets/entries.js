/**
 * ISI LOGBOOK
 * ---------------------------------------------------
 * Setiap objek = satu entri jurnal harian. Tambahkan entri baru
 * di PALING ATAS array supaya urutannya tetap terbaru-ke-lama.
 * Lihat README.md untuk format lengkap tiap field.
 */

const LOGBOOK_ENTRIES = [
  {
    date: "2026-12-17",
    category: "Laporan Akhir",
    title: "Revisi tugas akhir & laporan akhir magang",
    body: "Melanjutkan pengerjaan revisi tugas akhir magang serta meneruskan penyusunan laporan akhir magang."
  },
  {
    date: "2026-12-16",
    category: "Laporan Akhir",
    title: "Revisi tugas akhir & laporan akhir magang",
    body: "Melakukan pengerjaan revisi tugas akhir magang serta meneruskan penyusunan laporan akhir magang."
  },
  {
    date: "2026-12-15",
    category: "Laporan Akhir",
    title: "Merapikan & melengkapi laporan akhir magang",
    body: "Melanjutkan pengerjaan tugas akhir magang serta meneruskan penyusunan laporan akhir magang dengan merapikan dan melengkapi bagian-bagian laporan yang masih perlu disempurnakan."
  },
  {
    date: "2026-12-14",
    category: "Laporan Akhir",
    title: "Dashboard SIMPEG & melengkapi isi laporan akhir",
    body: "Melanjutkan pengerjaan tugas akhir magang dengan menyempurnakan dashboard SIMPEG serta melengkapi isi laporan akhir magang agar sesuai dengan kegiatan dan hasil pekerjaan yang telah dilakukan."
  },
  {
    date: "2026-12-11",
    category: "Laporan Akhir",
    title: "Menyempurnakan dashboard SIMPEG & menyusun laporan akhir",
    body: "Melanjutkan pengerjaan tugas akhir magang dengan menyempurnakan dashboard SIMPEG, sekaligus mengerjakan laporan akhir magang dengan menyusun dan melengkapi isi laporan berdasarkan dokumentasi kegiatan yang telah dilakukan."
  },
  {
    date: "2026-12-10",
    category: "Laporan Akhir",
    title: "Tugas akhir magang & mulai menyusun laporan akhir",
    body: "Masih melanjutkan pengerjaan tugas akhir magang serta mulai menyusun laporan akhir magang."
  },
  {
    date: "2026-12-09",
    category: "Dashboard",
    title: "Menyempurnakan tampilan & memeriksa data dashboard SIMPEG",
    body: "Melanjutkan pengerjaan dashboard SIMPEG dengan menyempurnakan tampilan serta memeriksa kembali kesesuaian data dan grafik kepegawaian yang ditampilkan agar akurat."
  },
  {
    date: "2026-12-08",
    category: "Dashboard",
    title: "Melengkapi fitur & tampilan dashboard SIMPEG",
    body: "Melanjutkan pengerjaan dashboard SIMPEG dengan melengkapi fitur dan tampilan pada dashboard kepegawaian, serta memastikan data yang ditampilkan sudah sesuai dengan kebutuhan yang telah ditentukan."
  },
  {
    date: "2026-12-07",
    category: "User Guide",
    title: "Revisi flowmap berdasarkan masukan",
    body: "Mengerjakan revisi flowmap SIM Perencanaan dengan menyesuaikan kembali alur proses pada diagram berdasarkan masukan yang ada, agar lebih akurat dan sesuai dengan kondisi sistem yang berjalan."
  },
  {
    date: "2026-12-04",
    category: "Dashboard",
    title: "Menyempurnakan tampilan data & grafik dashboard SIMPEG",
    body: "Melanjutkan pengerjaan proyek dashboard SIMPEG dengan menyempurnakan tampilan data dan grafik kepegawaian pada dashboard agar informasi yang ditampilkan lebih lengkap, akurat, dan mudah dibaca."
  },
  {
    date: "2026-12-03",
    category: "User Guide",
    title: "Menyesuaikan user guide dengan flowmap terbaru",
    body: "Melakukan revisi pada user guide SIM Perencanaan dengan menyesuaikan isi panduan dengan flowmap yang baru diperbarui, agar alur proses dan penjelasan penggunaan sistem tetap selaras dan konsisten."
  },
  {
    date: "2026-12-02",
    category: "User Guide",
    title: "Memeriksa ulang diagram flowmap hasil revisi",
    body: "Masih melanjutkan revisi flowmap SIM Perencanaan dengan memeriksa ulang setiap diagram yang telah diperbaiki, serta memastikan keterangan peran dan alur persetujuan sudah sesuai dengan proses yang berjalan pada sistem."
  },
  {
    date: "2026-12-01",
    category: "User Guide",
    title: "Merapikan tata letak diagram flowmap",
    body: "Masih melanjutkan revisi flowmap SIM Perencanaan dengan merapikan kembali tata letak diagram serta menyesuaikan alur proses pada beberapa modul agar lebih jelas dan konsisten."
  },
  {
    date: "2026-11-30",
    category: "User Guide",
    title: "Revisi flowmap SIM Perencanaan",
    body: "Melakukan revisi pada flowmap SIM Perencanaan dengan memperbaiki dan menyesuaikan bagian diagram yang masih kurang tepat agar alur proses dan peran tiap pengguna sesuai dengan kondisi sistem yang berjalan."
  },
  {
    date: "2026-11-27",
    category: "User Guide",
    title: "Merapikan susunan & redaksi panduan",
    body: "Masih meneruskan penyusunan user guide untuk sistem Perencanaan UNMAS dengan merapikan susunan dan redaksi penjelasan pada setiap bagian panduan agar konsisten, runtut, dan mudah dipahami oleh pengguna."
  },
  {
    date: "2026-11-26",
    category: "User Guide",
    title: "Memeriksa kelengkapan & kejelasan panduan",
    body: "Masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan memeriksa kembali kelengkapan dan kejelasan poin-poin panduan penggunaan, serta memperbaiki bagian yang masih perlu disesuaikan dengan alur sistem."
  },
  {
    date: "2026-11-25",
    category: "User Guide",
    title: "Menyelaraskan panduan dengan flowmap",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyelaraskan poin-poin panduan penggunaan dengan flowmap yang telah dibuat, agar penjelasan setiap alur lebih lengkap dan mudah diikuti pengguna."
  },
  {
    date: "2026-11-24",
    category: "User Guide",
    title: "Memeriksa kesesuaian flowmap dengan sistem",
    body: "Masih melanjutkan pengerjaan flowmap SIM Perencanaan dengan memeriksa kembali kesesuaian alur pada diagram dengan fitur dan proses yang berjalan di sistem, serta merapikan bagian yang masih perlu disesuaikan."
  },
  {
    date: "2026-11-23",
    category: "User Guide",
    title: "Meninjau & menyempurnakan flowmap",
    body: "Melanjutkan pengerjaan flowmap SIM Perencanaan dengan meninjau kembali dan menyempurnakan diagram yang telah dibuat agar alur proses dan peran tiap pengguna tergambar lebih jelas serta konsisten antar modul."
  },
  {
    date: "2026-11-20",
    category: "User Guide",
    title: "Flowmap Review & Finalisasi Program",
    body: "Melanjutkan pengerjaan flowmap SIM Perencanaan untuk alur Review dan Finalisasi Program, yang mencakup tahapan persetujuan berjenjang dari Koprodi hingga Rektor, serta alur Proposal Kegiatan Mahasiswa dari tingkat prodi hingga universitas."
  },
  {
    date: "2026-11-19",
    category: "User Guide",
    title: "Flowmap Data Master & alur hulu anggaran",
    body: "Mengerjakan flowmap SIM Perencanaan untuk modul Data Master (IKU dan Item Master) serta alur hulu anggaran, yaitu penyusunan kerangka dan IKU, perhitungan pendapatan, hingga penetapan pagu alokasi."
  },
  {
    date: "2026-11-18",
    category: "User Guide",
    title: "Finalisasi flowmap modul Subsidi & Monev Realisasi",
    body: "Melanjutkan pengerjaan diagram flowmap untuk modul Subsidi serta melakukan finalisasi, dan juga mengerjakan flowmap untuk modul Monev Realisasi pada sistem Perencanaan UNMAS agar alur prosesnya tergambar lengkap dan sesuai dengan fungsi sistem."
  },
  {
    date: "2026-11-17",
    category: "User Guide",
    title: "Melengkapi flow diagram user guide",
    body: "Melanjutkan pengerjaan flow diagram pada user guide sistem Perencanaan UNMAS dengan melengkapi dan merapikan alur proses agar tahapan penggunaan sistem tergambar lebih jelas dan sesuai dengan poin-poin panduan."
  },
  {
    date: "2026-11-16",
    category: "Dashboard",
    title: "Melanjutkan tampilan data & grafik dashboard",
    body: "Melakukan pengerjaan proyek dashboard dengan melanjutkan penyusunan tampilan data dan grafik pada dashboard kepegawaian agar informasi yang ditampilkan lebih lengkap dan mudah dibaca."
  },
  {
    date: "2026-11-13",
    category: "User Guide",
    title: "Diagram flow teknis: modul Pagu & Review Approval",
    body: "Melanjutkan pengerjaan diagram flow sisi teknis untuk sistem Perencanaan UNMAS, dengan fokus memetakan alur proses pada modul Pagu serta modul Review dan Approval."
  },
  {
    date: "2026-11-12",
    category: "User Guide",
    title: "Diagram flow teknis: interaksi antar komponen",
    body: "Melakukan pengerjaan diagram flow sisi teknis untuk sistem Perencanaan UNMAS dengan memetakan alur proses di balik sistem, seperti interaksi antar komponen dan tahapan pemrosesan data."
  },
  {
    date: "2026-11-11",
    category: "User Guide",
    title: "Merapikan format & redaksi panduan",
    body: "Masih meneruskan penyusunan user guide sistem Perencanaan UNMAS dengan merapikan format dan redaksi panduan penggunaan agar konsisten dan mudah dipahami oleh pengguna."
  },
  {
    date: "2026-11-10",
    category: "User Guide",
    title: "Memeriksa kelengkapan panduan tiap role",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan memeriksa kembali kelengkapan panduan pada setiap role pengguna serta memperbaiki bagian yang masih perlu disesuaikan."
  },
  {
    date: "2026-11-09",
    category: "User Guide",
    title: "Menyempurnakan susunan poin panduan",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan susunan dan penjelasan pada poin-poin panduan penggunaan agar lebih runtut dan mudah dipahami oleh pengguna."
  },
  {
    date: "2026-11-06",
    category: "User Guide",
    title: "Peninjauan akhir seluruh isi panduan",
    body: "Masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan melakukan peninjauan akhir terhadap seluruh isi panduan agar lengkap, konsisten, dan sesuai dengan fitur yang tersedia pada sistem."
  },
  {
    date: "2026-11-05",
    category: "Dashboard",
    title: "Melengkapi tampilan data & grafik read-only",
    body: "Meneruskan pengerjaan dashboard kepegawaian dengan melengkapi tampilan data dan grafik yang bersifat read only, sambil tetap menyempurnakan user guide sistem Perencanaan UNMAS agar sesuai dengan fitur yang tersedia."
  },
  {
    date: "2026-11-04",
    category: "User Guide",
    title: "Menyempurnakan panduan & kembali ke dashboard kepegawaian",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan poin-poin panduan penggunaan, serta mulai kembali mengerjakan dashboard kepegawaian pada bagian yang masih tersisa."
  },
  {
    date: "2026-11-03",
    category: "User Guide",
    title: "Memeriksa kesesuaian panduan dengan fitur sistem",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan memeriksa kembali kesesuaian isi panduan dengan fitur pada sistem serta memperbaiki bagian penjelasan yang masih kurang jelas."
  },
  {
    date: "2026-11-02",
    category: "User Guide",
    title: "Menyempurnakan kembali isi panduan",
    body: "Masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan kembali isi panduan penggunaan agar lebih lengkap, rapi, dan mudah dipahami oleh pengguna."
  },
  {
    date: "2026-10-30",
    category: "User Guide",
    title: "Peninjauan akhir isi panduan Perencanaan",
    body: "Masih mengerjakan user guide sistem Perencanaan UNMAS dengan melakukan peninjauan akhir terhadap isi panduan agar sesuai dengan alur sistem dan konsisten di setiap bagiannya."
  },
  {
    date: "2026-10-29",
    category: "User Guide",
    title: "Menyempurnakan redaksi penjelasan user guide",
    body: "Meneruskan penyusunan user guide sistem Perencanaan UNMAS dengan menyempurnakan susunan dan redaksi penjelasan agar alur penggunaan sistem lebih runtut dan mudah diikuti."
  },
  {
    date: "2026-10-28",
    category: "User Guide",
    title: "Melengkapi bagian panduan yang belum tersusun",
    body: "Masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan melengkapi panduan penggunaan pada beberapa bagian yang belum tersusun secara lengkap."
  },
  {
    date: "2026-10-27",
    category: "User Guide",
    title: "Memeriksa kesesuaian panduan dengan alur sistem",
    body: "Masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan memeriksa kembali kesesuaian isi panduan dengan alur sistem serta merapikan penjelasan pada setiap bagian agar lebih jelas bagi pengguna."
  },
  {
    date: "2026-10-26",
    category: "User Guide",
    title: "Menyempurnakan kembali poin panduan",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan meninjau kembali dan menyempurnakan poin-poin panduan penggunaan agar lebih lengkap serta mudah dipahami oleh pengguna."
  },
  {
    date: "2026-10-23",
    category: "User Guide",
    title: "Memfinalisasi poin panduan Perencanaan",
    body: "Masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan memfinalisasi poin-poin panduan penggunaan serta memastikan kesesuaiannya dengan diagram flowmap yang telah dibuat."
  },
  {
    date: "2026-10-22",
    category: "User Guide",
    title: "Meninjau kelengkapan flowmap & panduan",
    body: "Masih melanjutkan pengerjaan diagram flowmap dan user guide sistem Perencanaan UNMAS, dengan meninjau kembali kelengkapan alur proses dan panduan penggunaan agar sesuai dengan fungsi sistem yang berjalan."
  },
  {
    date: "2026-10-21",
    category: "User Guide",
    title: "Menyelaraskan flowmap dengan panduan",
    body: "Melanjutkan pengerjaan diagram flowmap serta user guide sistem Perencanaan UNMAS, dengan menyelaraskan alur pada flowmap dengan poin-poin panduan penggunaan agar informasinya konsisten dan mudah dipahami pengguna."
  },
  {
    date: "2026-10-20",
    category: "User Guide",
    title: "Menyempurnakan detail alur flowmap",
    body: "Melanjutkan pengerjaan diagram flowmap pada user guide sistem Perencanaan UNMAS dengan menyempurnakan detail alur proses serta menyesuaikannya dengan poin-poin panduan penggunaan agar lebih mudah dipahami."
  },
  {
    date: "2026-10-19",
    category: "User Guide",
    title: "Melengkapi flowmap alur proses",
    body: "Saya melanjutkan pengerjaan diagram flowmap pada user guide sistem Perencanaan UNMAS dengan melengkapi dan merapikan alur proses agar tahapan antar pengguna tergambar secara jelas dan konsisten."
  },
  {
    date: "2026-10-16",
    category: "User Guide",
    title: "Menyempurnakan diagram flowmap user guide",
    body: "Masih mengerjakan user guide sistem Perencanaan UNMAS dengan menyempurnakan diagram flowmap yang telah dibuat, serta menyesuaikannya dengan poin-poin panduan penggunaan agar lebih jelas dan mudah dipahami."
  },
  {
    date: "2026-10-15",
    category: "User Guide",
    title: "Flowmap alur kerja antar pengguna",
    body: "Saya meneruskan penyusunan diagram flowmap pada user guide sistem Perencanaan UNMAS, dengan memetakan tahapan proses agar urutan alur kerja antar pengguna lebih terstruktur."
  },
  {
    date: "2026-10-14",
    category: "User Guide",
    title: "Mulai membuat diagram flowmap",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dan mulai menambahkan pembuatan diagram flowmap untuk memvisualisasikan alur proses yang berjalan pada sistem."
  },
  {
    date: "2026-10-13",
    category: "User Guide",
    title: "Diagram flow alur kerja sistem Perencanaan",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS, dengan fokus menyusun diagram flow alur kerja sistem untuk menggambarkan tahapan proses secara lebih jelas dan terstruktur."
  },
  {
    date: "2026-10-12",
    category: "User Guide",
    title: "Menyempurnakan poin panduan Perencanaan",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan poin-poin panduan penggunaan agar alur dan penjelasannya semakin lengkap dan mudah diikuti pengguna."
  },
  {
    date: "2026-10-09",
    category: "User Guide",
    title: "Merapikan & melengkapi user guide Perencanaan",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan merapikan dan melengkapi poin-poin panduan penggunaan agar mudah dipahami oleh pengguna."
  },
  {
    date: "2026-10-08",
    category: "Dokumentasi",
    title: "Menyempurnakan workflow sistem UNMAS",
    body: "Melanjutkan pembuatan alur kerja (workflow) sistem UNMAS dengan menyempurnakan dan merapikan tahapan-tahapan alur agar lebih jelas dan sesuai dengan proses yang berjalan pada sistem."
  },
  {
    date: "2026-10-07",
    category: "Dokumentasi",
    title: "Membuat workflow sistem UNMAS",
    body: "Membuat alur kerja (workflow) sistem UNMAS sebagai bagian dari dokumentasi pengembangan sistem."
  },
  {
    date: "2026-10-06",
    category: "Dashboard",
    title: "Grafik kepegawaian per fakultas & prodi",
    body: "Melanjutkan pengerjaan dashboard kepegawaian dengan fokus pada penyusunan grafik kepegawaian berdasarkan fakultas dan program studi/unit."
  },
  {
    date: "2026-10-05",
    category: "Dashboard",
    title: "KPI utama: total, aktif & tidak aktif/cuti",
    body: "Melanjutkan pengerjaan dashboard kepegawaian dengan fokus pada penyusunan KPI utama, meliputi total pegawai, pegawai aktif, dan pegawai tidak aktif/cuti."
  },
  {
    date: "2026-10-02",
    category: "Dashboard",
    title: "KPI, grafik & panel operasional admin",
    body: "Masih melanjutkan pengerjaan dashboard kepegawaian pada branch yang telah dibuat, dengan menyempurnakan KPI utama, grafik kepegawaian, dan panel operasional admin sesuai rincian tugas yang telah ditentukan."
  },
  {
    date: "2026-10-01",
    category: "Dashboard",
    title: "Menyusun KPI utama dashboard kepegawaian",
    body: "Melanjutkan pengerjaan dashboard kepegawaian pada branch yang telah dibuat sebelumnya, dengan menyusun KPI utama."
  },
  {
    date: "2026-09-30",
    category: "Dashboard",
    title: "Mulai dashboard kepegawaian",
    body: "Mulai mengerjakan tugas baru berupa pembuatan dashboard kepegawaian."
  },
  {
    date: "2026-09-29",
    category: "User Guide",
    title: "User guide Perencanaan & testing Rencana Penganggaran",
    body: "Meneruskan penyusunan user guide untuk sistem Perencanaan UNMAS dan melakukan testing pada Rencana Penganggaran."
  },
  {
    date: "2026-09-28",
    category: "User Guide",
    title: "Melengkapi & merapikan user guide Perencanaan",
    body: "Meneruskan penyusunan user guide untuk sistem Perencanaan UNMAS, dengan melengkapi dan merapikan panduan penggunaan agar setiap langkah dalam alur sistem dapat dijelaskan dengan jelas kepada pengguna."
  },
  {
    date: "2026-09-25",
    category: "User Guide",
    title: "User guide Perencanaan: Staff Univ, Fakultas & Prodi",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS, dengan fokus menyusun panduan penggunaan untuk role Staff Universitas, Staff Fakultas, dan Staff Prodi."
  },
  {
    date: "2026-09-24",
    category: "User Guide",
    title: "Menyempurnakan user guide Perencanaan UNMAS",
    body: "Melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan kembali poin-poin panduan yang telah disusun."
  },
  {
    date: "2026-09-23",
    category: "User Guide",
    title: "Meninjau alur penjelasan user guide Perencanaan",
    body: "Meneruskan penyusunan user guide untuk sistem Perencanaan UNMAS, dengan meninjau kembali poin-poin panduan yang ada agar alur penjelasannya lebih runtut dan mudah diikuti pengguna."
  },
  {
    date: "2026-09-22",
    category: "User Guide",
    title: "Lanjutan user guide Perencanaan UNMAS",
    body: "Saya masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan kembali poin-poin panduan yang telah disusun."
  },
  {
    date: "2026-09-21",
    category: "User Guide",
    title: "User guide Perencanaan: role Rektor & Wakil Rektor",
    body: "Saya masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS, dengan fokus menyusun panduan penggunaan untuk role Rektor dan Wakil Rektor."
  },
  {
    date: "2026-09-18",
    category: "User Guide",
    title: "User guide Perencanaan: beberapa role pengguna",
    body: "Saya masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan poin-poin panduan penggunaan untuk beberapa role pengguna."
  },
  {
    date: "2026-09-17",
    category: "User Guide",
    title: "Menyempurnakan poin panduan Perencanaan UNMAS",
    body: "Saya masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan kembali poin-poin panduan yang telah disusun."
  },
  {
    date: "2026-09-16",
    category: "User Guide",
    title: "Lanjutan penyempurnaan user guide Perencanaan",
    body: "Saya masih melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan kembali poin-poin panduan yang telah disusun."
  },
  {
    date: "2026-09-15",
    category: "User Guide",
    title: "Menyempurnakan user guide Perencanaan UNMAS",
    body: "Saya melanjutkan pengerjaan user guide untuk sistem Perencanaan UNMAS dengan menyempurnakan poin-poin panduan yang telah disusun sebelumnya."
  },
  {
    date: "2026-09-14",
    category: "User Guide",
    title: "Mulai user guide sistem Perencanaan UNMAS",
    body: "Saya mulai menyusun user guide untuk sistem Perencanaan UNMAS dengan menyusun poin-poin panduan penggunaan sesuai alur sistem."
  },
  {
    date: "2026-09-11",
    category: "User Guide",
    title: "Meninjau ulang panduan SIM Wisuda",
    body: "Masih melanjutkan penyempurnaan rancangan user guide untuk sistem SIM Wisuda, dengan meninjau kembali poin-poin panduan yang telah disusun agar lebih jelas dan mudah dipahami oleh pengguna."
  },
  {
    date: "2026-09-10",
    category: "User Guide",
    title: "Menyempurnakan poin-poin panduan SIM Wisuda",
    body: "Melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan menyempurnakan kembali poin-poin panduan yang telah disusun."
  },
  {
    date: "2026-09-09",
    category: "User Guide",
    title: "Menyempurnakan panduan SIM Wisuda",
    body: "Melanjutkan pengerjaan user guide untuk sistem SIM Wisuda dengan menyempurnakan panduan yang disusun."
  },
  {
    date: "2026-09-08",
    category: "User Guide",
    title: "Lanjutan user guide SIM Wisuda",
    body: "Melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan menyusun poin-poin panduan penggunaan sesuai alur sistem."
  },
  {
    date: "2026-09-07",
    category: "User Guide",
    title: "Menyempurnakan panduan SIM Wisuda",
    body: "Melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan menyempurnakan kembali panduan yang disusun."
  },
  {
    date: "2026-09-04",
    category: "User Guide",
    title: "Menyempurnakan poin-poin panduan SIM Wisuda",
    body: "Melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan menyempurnakan kembali poin-poin panduan yang telah disusun."
  },
  {
    date: "2026-09-03",
    category: "User Guide",
    title: "Melengkapi panduan penggunaan SIM Wisuda",
    body: "Masih melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan melengkapi poin-poin panduan penggunaan yang telah disusun sebelumnya."
  },
  {
    date: "2026-09-02",
    category: "User Guide",
    title: "Menyempurnakan poin-poin panduan SIM Wisuda",
    body: "Melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan menyempurnakan poin-poin panduan yang telah disusun sebelumnya."
  },
  {
    date: "2026-09-01",
    category: "User Guide",
    title: "Menyusun poin panduan SIM Wisuda",
    body: "Melanjutkan pengerjaan rancangan user guide untuk sistem SIM Wisuda dengan menyusun poin-poin panduan penggunaan sesuai alur sistem."
  },
  {
    date: "2026-08-31",
    category: "User Guide",
    title: "Mulai rancangan user guide SIM TA, SIM KKN & SIM Wisuda",
    body: "Mulai menyusun rancangan user guide untuk sistem SIM TA, SIM KKN, dan SIM Wisuda sebagai panduan bagi pengguna sistem tersebut."
  },
  {
    date: "2026-08-28",
    category: "Testing Web",
    title: "Laporan hasil UAT SIM Keuangan",
    body: "Melanjutkan menyusun laporan hasil pengujian UAT yang telah dilakukan pada sistem SIM Keuangan modul Pagu dan Perencanaan untuk website Satu Umas, dengan merangkum hasil skenario pengujian area Akses dan Navigasi Peran ke dalam dokumentasi laporan pengujian."
  },
  {
    date: "2026-08-27",
    category: "Testing Web",
    title: "UAT hak akses halaman Pagu Anggaran",
    body: "Melanjutkan pengujian UAT dengan mengecek ulang hak akses halaman Pagu Anggaran serta menguji akses halaman Perencanaan Program, Master Data, dan Review dan Approval untuk seluruh role, untuk memastikan tidak ada menu sidebar yang bocor maupun hilang."
  },
  {
    date: "2026-08-26",
    category: "Testing Web",
    title: "UAT SIM Keuangan – pergantian Role Aktif",
    body: "Melakukan pengujian UAT pada sistem SIM Keuangan modul Pagu dan Perencanaan untuk website Satu Umas, dengan fokus menguji mekanisme pergantian Role Aktif serta memastikan dropdown role dan notifikasi sukses berjalan dengan baik."
  }
];

/**
 * RINGKASAN MINGGUAN (opsional)
 * ---------------------------------------------------
 * Kunci = nomor minggu magang (Minggu ke-1 = minggu yang memuat tanggal
 * mulai di config.js; minggu berjalan Senin–Jumat). Kalau satu minggu tidak
 * punya ringkasan, halaman tetap menampilkan daftar kegiatan hariannya.
 */
const WEEKLY_SUMMARIES = {
  1: {
    title: "UAT SIM Keuangan – Pagu & Perencanaan",
    body: "Melakukan pengujian UAT sistem SIM Keuangan modul Pagu dan Perencanaan untuk website Satu Umas: mekanisme pergantian Role Aktif, hak akses seluruh halaman untuk setiap role, serta menyusun laporan hasil UAT."
  },
  2: {
    title: "Mulai user guide SIM TA, SIM KKN & SIM Wisuda",
    body: "Memulai penyusunan rancangan user guide untuk sistem SIM TA, SIM KKN, dan SIM Wisuda, lalu memfokuskan pengerjaan pada panduan SIM Wisuda sesuai alur sistem."
  },
  3: {
    title: "Penyempurnaan user guide SIM Wisuda",
    body: "Melanjutkan dan menyempurnakan poin-poin panduan SIM Wisuda agar lebih jelas dan mudah dipahami pengguna."
  },
  4: {
    title: "User guide Perencanaan UNMAS dimulai",
    body: "Memulai user guide sistem Perencanaan UNMAS dengan menyusun poin panduan sesuai alur sistem, lalu menyempurnakannya untuk beberapa role pengguna."
  },
  5: {
    title: "User guide Perencanaan: Rektor, Wakil Rektor & Staff",
    body: "Menyusun panduan penggunaan sistem Perencanaan UNMAS untuk role Rektor dan Wakil Rektor, kemudian Staff Universitas, Staff Fakultas, dan Staff Prodi."
  },
  6: {
    title: "User guide Perencanaan & mulai dashboard kepegawaian",
    body: "Merapikan user guide Perencanaan UNMAS dan melakukan testing pada Rencana Penganggaran, lalu mulai mengerjakan dashboard kepegawaian dengan menyusun KPI utama, grafik kepegawaian, dan panel operasional admin."
  },
  7: {
    title: "Dashboard kepegawaian & workflow sistem UNMAS",
    body: "Menyusun KPI utama (total, aktif, dan tidak aktif/cuti) serta grafik kepegawaian per fakultas dan prodi/unit, membuat dan merapikan workflow sistem UNMAS, lalu kembali melengkapi user guide Perencanaan."
  },
  8: {
    title: "Diagram flow & flowmap user guide Perencanaan",
    body: "Menyempurnakan poin panduan user guide Perencanaan UNMAS, kemudian menyusun diagram flow dan flowmap untuk memvisualisasikan alur kerja antar pengguna pada sistem."
  },
  9: {
    title: "Flowmap alur proses & panduan Perencanaan",
    body: "Menyempurnakan dan menyelaraskan diagram flowmap dengan poin-poin panduan sistem Perencanaan UNMAS, lalu memfinalisasi isi panduan agar sesuai dengan fungsi sistem."
  },
  10: {
    title: "Merapikan & memfinalisasi user guide Perencanaan",
    body: "Meninjau kembali, melengkapi, dan merapikan susunan serta redaksi user guide sistem Perencanaan UNMAS hingga peninjauan akhir."
  },
  11: {
    title: "User guide Perencanaan & kembali ke dashboard kepegawaian",
    body: "Menyempurnakan isi panduan sistem Perencanaan UNMAS, lalu mulai kembali mengerjakan dashboard kepegawaian dengan melengkapi tampilan data dan grafik read-only."
  },
  12: {
    title: "Panduan tiap role & diagram flow teknis",
    body: "Merapikan susunan dan kelengkapan user guide Perencanaan UNMAS untuk setiap role, lalu mulai memetakan diagram flow teknis sistem pada modul Pagu serta Review dan Approval."
  },
  13: {
    title: "Dashboard kepegawaian & flowmap modul Subsidi, Monev, dan anggaran",
    body: "Melanjutkan tampilan dashboard kepegawaian, lalu menyelesaikan flowmap untuk modul Subsidi, Monev Realisasi, Data Master, serta alur Review dan Finalisasi Program."
  },
  14: {
    title: "Menyempurnakan flowmap & menyelaraskan user guide",
    body: "Meninjau dan menyempurnakan flowmap SIM Perencanaan, lalu menyelaraskan poin-poin panduan penggunaan dengan flowmap agar konsisten dan mudah diikuti."
  },
  15: {
    title: "Revisi flowmap & user guide SIM Perencanaan, dashboard SIMPEG",
    body: "Merevisi flowmap SIM Perencanaan (tata letak, alur proses, dan keterangan peran), menyelaraskan user guide dengan flowmap terbaru, lalu melanjutkan tampilan data dan grafik dashboard SIMPEG."
  },
  16: {
    title: "Dashboard SIMPEG & mulai laporan akhir magang",
    body: "Merevisi flowmap berdasarkan masukan, menyempurnakan dashboard SIMPEG (fitur, tampilan, kesesuaian data dan grafik), serta mulai mengerjakan tugas akhir dan menyusun laporan akhir magang."
  },
  17: {
    title: "Revisi tugas akhir & penyusunan laporan akhir magang",
    body: "Menyempurnakan dashboard SIMPEG, merapikan dan melengkapi isi laporan akhir magang, serta mengerjakan revisi tugas akhir magang."
  }
};
