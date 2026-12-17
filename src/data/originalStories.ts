import { ChapterContent, BookItem } from '../types';

const stories: Record<string, { title: string; paragraphs: string[]; question: string; answers: string[]; answer: number; explanation: string; vocab: string[] }> = {
  'misteri-jam': {
    title: 'Rahasia di Balik Jarum Jam',
    paragraphs: [
      'Setiap pukul tiga, lonceng tua di perpustakaan Desa Pelangi berbunyi tiga kali. Suatu sore, Nara mendengar bunyi keempat. Ia menoleh kepada sahabatnya, Beni. “Kamu dengar juga?” bisiknya.',
      'Mereka mendekati jam kayu itu bersama Bu Rina, penjaga perpustakaan. Jarum panjangnya berhenti menunjuk gambar bulan kecil. Di bawah gambar itu ada secarik kertas: carilah tempat kisah-kisah lama beristirahat.',
      'Beni ingin langsung membuka lemari terkunci. Nara menggeleng. “Kita tanya dulu, ya.” Bu Rina menjelaskan bahwa lemari itu berisi buku sejarah desa yang sangat rapuh.',
      'Di samping lemari, Nara menemukan kartu katalog bergambar bulan. Nomornya cocok dengan nomor pada kunci cadangan di meja Bu Rina. Dengan izin penjaga perpustakaan, mereka membuka pintu lemari perlahan.',
      'Di dalamnya ada album foto dan catatan tentang cara warga menanam pohon di tepi sungai. Bunyi keempat ternyata berasal dari pegas jam yang longgar, bukan hantu perpustakaan.',
      'Keesokan harinya warga membaca catatan itu bersama dan menanam bibit baru. Nara tersenyum. Misteri mereka berakhir dengan sebuah rencana baik untuk desa.',
    ],
    question: 'Apa yang dilakukan Nara sebelum membuka lemari terkunci?',
    answers: ['Meminta izin kepada Bu Rina', 'Mendobrak pintu', 'Menyembunyikan kunci'], answer: 0,
    explanation: 'Nara meminta izin karena lemari menyimpan buku-buku tua yang rapuh.', vocab: ['Katalog', 'Pegas', 'Bibit'],
  },
  'kijang-emas': {
    title: 'Jejak Air untuk Semua',
    paragraphs: [
      'Di sebuah desa dekat hutan, musim kemarau datang lebih panjang dari biasanya. Sumur mulai surut dan kebun warga mengering. Lila, seekor rusa muda, khawatir melihat teman-temannya kesulitan mencari air.',
      'Suatu pagi, Lila bertemu kijang berbulu keemasan di bawah pohon beringin. “Air itu berharga untuk semua,” kata Kijang Emas. Ia mengajak Lila mengikuti jejak burung menuju lereng bukit.',
      'Di sana mereka menemukan mata air kecil yang tertutup ranting dan tanah. Lila ingin membersihkannya sendiri, tetapi Kijang Emas mengingatkan bahwa lereng bisa longsor jika digali sembarangan.',
      'Mereka meminta bantuan warga. Bersama-sama, warga menyingkirkan ranting dengan hati-hati dan membuat saluran sederhana menuju penampungan. Sebagian air dibiarkan mengalir untuk tumbuhan dan hewan.',
      'Saat hujan kembali turun, warga menanam pohon di sekitar mata air agar tanah tetap kuat. Lila belajar bahwa jalan keluar terbaik sering lahir ketika semua makhluk bekerja sama.',
    ],
    question: 'Mengapa warga menanam pohon di sekitar mata air?',
    answers: ['Agar tanah tetap kuat dan air terjaga', 'Agar mata air tertutup', 'Agar hewan menjauh'], answer: 0,
    explanation: 'Akar pohon membantu menjaga tanah dan lingkungan sekitar mata air.', vocab: ['Kemarau', 'Mata air', 'Penampungan'],
  },
  'misteri-samudra-biru': {
    title: 'Pesan dari Terumbu Karang',
    paragraphs: [
      'Pagi itu, Dira dan Ayah berjalan di pantai sambil membawa kantong kain. Di antara ombak kecil, Dira melihat botol plastik tersangkut di dekat batu.',
      'Seekor kepiting kecil bersembunyi di sebelahnya. Dira mengangkat botol itu dengan hati-hati dan menemukan gambar karang berwarna pada kertas di dalamnya.',
      'Gambar tersebut dibuat oleh klub laut sekolah. Di belakangnya tertulis ajakan menjaga pantai agar sampah tidak terbawa ke rumah ikan dan hewan laut.',
      'Dira mengajak teman-temannya membersihkan pantai bersama orang dewasa. Mereka memilah sampah yang ditemukan dan membawa pulang barang yang bisa didaur ulang.',
      'Beberapa minggu kemudian, mereka memasang poster tentang terumbu karang di sekolah. Dira sadar bahwa menjaga laut bisa dimulai dari tindakan kecil di darat.',
    ],
    question: 'Apa yang dilakukan Dira bersama teman-temannya?',
    answers: ['Membersihkan pantai dan memilah sampah', 'Membuang botol ke laut', 'Mengambil semua karang'], answer: 0,
    explanation: 'Mereka mengumpulkan dan memilah sampah agar tidak terbawa ke laut.', vocab: ['Terumbu karang', 'Daur ulang', 'Pesisir'],
  },
};

export function originalStory(book: BookItem): ChapterContent | null {
  const story = stories[book.id];
  if (!story) return null;
  return {
    chapterNumber: 1,
    partLabel: 'CERITA PILIHAN • BAB 1',
    title: story.title,
    duration: '5 menit baca',
    banner: book.cover,
    paragraphs: story.paragraphs,
    quote: '“Petualangan kecil bisa membawa perubahan besar.”',
    defaultNote: 'Hal yang paling kuingat',
    newVocab: story.vocab,
    quiz: [{ id: book.id + '-story-q1', question: story.question, options: story.answers, correctIndex: story.answer, explanation: story.explanation }],
  };
}
