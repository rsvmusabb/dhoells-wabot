// Definisi tools untuk aiService (dipisah dari aiService.js agar file tetap mudah ditinjau).
const PUBLIC_TOOLS = [
  {
    type: "function",
    function: {
      name: "get_schedule",
      description: "Mengecek jadwal perkuliahan Gunadarma untuk kelas 2IA13, 2IA14, atau 2IA15 pada hari ini atau hari tertentu secara akurat. WAJIB dipanggil jika user bertanya tentang jadwal kuliah hari ini, besok, atau matkul aktif jam ini.",
      parameters: {
        type: "object",
        properties: {
          className: {
            type: "string",
            description: "Nama kelas: '2IA13', '2IA14', '2IA15', atau 'ALL' jika belum tahu kelasnya"
          },
          dayName: {
            type: "string",
            description: "Nama hari: 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'. Kosongkan untuk hari ini."
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_lab_schedule",
      description: "Mengecek jadwal praktikum Laboratorium Informatika Universitas Gunadarma (Lab J322 Offline, Lab J1 Online, Lab Online) berdasarkan kelas (contoh: '2IA13', '2IA14', '2IA15', '3IA16', '4IA20') atau ruangan lab ('J322', 'J1', 'ONLINE'). WAJIB dipanggil jika user bertanya tentang jadwal praktikum lab.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Nama kelas (contoh: '2IA13', '2IA14', '3IA16') atau kode ruangan lab ('J322', 'J1', 'ONLINE')"
          },
          dayName: {
            type: "string",
            description: "Nama hari jika ingin memfilter: 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'"
          }
        },
        required: ["query"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_lepkom_schedule",
      description: "Mengecek jadwal kursus LEPKOM Universitas Gunadarma (Lembaga Pendidikan Komputer) berdasarkan kelas (contoh: '2IA13', '2IA14', '2IA15'). WAJIB dipanggil jika user bertanya tentang jadwal kursus LEPKOM.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Nama kelas (contoh: '2IA13', '2IA14', '2IA15')"
          }
        },
        required: ["query"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_current_time_and_date",
      description: "Mendapatkan waktu real-time yang akurat: jam, menit, detik, nama hari, tanggal, bulan, dan tahun saat ini (WIB/WITA/WIT).",
      parameters: {
        type: "object",
        properties: {
          timezone: {
            type: "string",
            description: "Zona waktu, default: 'Asia/Jakarta' (WIB). Pilihan lain: 'Asia/Makassar' (WITA), 'Asia/Jayapura' (WIT)"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_weather",
      description: "Mengecek informasi cuaca real-time di suatu kota atau wilayah (suhu, cuaca, kelembapan, angin).",
      parameters: {
        type: "object",
        properties: {
          location: {
            type: "string",
            description: "Nama kota atau daerah, contoh: 'Tambun Selatan, Bekasi', 'Kalimalang, Bekasi', 'Jakarta', 'Bogor', 'Bandung', 'Surabaya', dll."
          }
        },
        required: ["location"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "save_user_memory",
      description: "Menyimpan memori khusus tentang pengguna ini ke database profil pribadi secara permanen (nama panggilan, kelas 2IA13/2IA14/2IA15, preferensi, fakta unik, atau koreksi). Panggil tool ini setiap kali pengguna memberitahukan identitasnya atau hal pribadi agar kamu selalu ingat di obrolan selanjutnya.",
      parameters: {
        type: "object",
        properties: {
          category: {
            type: "string",
            enum: ["name", "class", "preference", "fact", "correction", "vibe", "style", "nickname"],
            description: "Kategori memori: 'name' (nama panggilan), 'class' (kelas kuliah seperti 2IA13), 'preference' (kebiasaan/gaya bicara yang disukai), 'fact' (fakta/kegiatan/keadaan user), 'correction' (koreksi khusus dari user), 'vibe' (vibe/karakter di grup), 'style' (gaya komunikasi santai/sopan), 'nickname' (julukan akrab)"
          },
          content: {
            type: "string",
            description: "Isi informasi/fakta yang ingin disimpan ke memori profil user"
          }
        },
        required: ["category", "content"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "record_group_social_fact",
      description: "Mencatat fakta bersama ke MEMORI BERSAMA grup (bukan ke profil pribadi target): dinamika pertemanan, sirkel tongkrongan, julukan lucu, atau info yang disepakati anggota grup. Tersimpan dengan nama penulisnya dan hanya berlaku di grup ini. Panggil saat anggota grup minta Claryn mengingat sesuatu tentang grup/teman (misal 'inget ya, Naufal alergi kacang').",
      parameters: {
        type: "object",
        properties: {
          targetUser: {
            type: "string",
            description: "Nomor telepon, LID, atau nama anggota yang dicatat (contoh: 'Levin', 'Dimas', '628xxx')"
          },
          socialFact: {
            type: "string",
            description: "Fakta sosial/tongkrongan (contoh: 'Suka panik pas deadline COBOL', 'Sering nongkrong di kantin Kalimalang', 'Teman akrab Musa di 2IA13')"
          }
        },
        required: ["targetUser", "socialFact"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "save_shared_memory",
      description: "Menyimpan memori bersama grup (COLLAB): fakta/info yang disepakati anggota grup agar Claryn mengingatnya di grup ini (misal 'jadwal futsal tiap Jumat sore', 'Naufal alergi kacang', 'tugas AP3 dikumpul hari Kamis'). Hanya berfungsi di grup; tersimpan dengan nama penulisnya dan bisa dibaca semua anggota grup itu. Panggil saat anggota grup berkata 'inget ya', 'catat ini', atau 'jangan lupa'.",
      parameters: {
        type: "object",
        properties: {
          text: {
            type: "string",
            description: "Isi memori bersama yang ingin disimpan untuk grup ini"
          },
          targetNumber: {
            type: "string",
            description: "Nomor telepon/LID anggota yang terkait dengan memori ini, jika ada (opsional)"
          }
        },
        required: ["text"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_shared_memory",
      description: "Membaca memori bersama grup ini: fakta-fakta yang pernah disimpan anggota grup. Hanya berfungsi di grup.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "delete_shared_memory",
      description: "Menghapus satu memori bersama grup berdasarkan ID-nya (lihat dari get_shared_memory). Hanya penulis memori itu atau Owner yang bisa menghapus.",
      parameters: {
        type: "object",
        properties: {
          memoryId: {
            type: "string",
            description: "ID memori bersama yang ingin dihapus (format 'sm_...')"
          }
        },
        required: ["memoryId"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "record_lesson_learned",
      description: "Mencatat wawasan baru / auto-improvement sistem Claryn saat kamu menyadari kesalahan, mendapat koreksi berharga, atau aturan penting baru. Wawasan ini akan otomatis dipelajari Claryn agar tidak mengulang kesalahan yang sama kepada siapa pun di masa depan.",
      parameters: {
        type: "object",
        properties: {
          lesson: {
            type: "string",
            description: "Pelajaran konkret yang dipelajari untuk memperbaiki respon Claryn ke depan"
          }
        },
        required: ["lesson"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "record_user_insight",
      description: "Mencatat aturan khusus atau gaya respon yang dipelajari untuk pengguna ini agar respon Claryn ke depan semakin pas dengan keinginannya (Personalized Auto-Improvement).",
      parameters: {
        type: "object",
        properties: {
          insight: {
            type: "string",
            description: "Aturan pembelajaran spesifik untuk pengguna aktif ini (contoh: 'Berikan jawaban to the point', 'Utamakan kode praktis')"
          }
        },
        required: ["insight"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_user_combo_info",
      description: "Melihat riwayat interaksi, kerja sama kelompok, atau hubungan sinergi antara pengguna ini dengan pengguna lain (Combo Memory).",
      parameters: {
        type: "object",
        properties: {
          targetUser: {
            type: "string",
            description: "Nomor telepon atau nama pengguna lain yang ingin dicek hubungannya dengan pengguna aktif (opsional)"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_user_profile",
      description: "Melihat profil memori pengguna saat ini (nama, kelas kuliah, preferensi, fakta, dan catatan koreksi).",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "create_tempmail",
      description: "Membuat akun email sementara (disposable temp mail) baru untuk pengguna aktif guna verifikasi atau pendaftaran.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_tempmail_inbox",
      description: "Mengecek kotak masuk email sementara pengguna aktif untuk melihat daftar pesan baru atau kode OTP verifikasi.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "read_tempmail_message",
      description: "Membaca isi lengkap pesan email sementara berdasarkan nomor urut (contoh: '1') atau ID pesan.",
      parameters: {
        type: "object",
        properties: {
          identifier: {
            type: "string",
            description: "Nomor urut pesan (misal: '1') atau ID pesan"
          }
        },
        required: ["identifier"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "delete_tempmail",
      description: "Menghapus sesi email sementara aktif milik pengguna.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "generate_password",
      description: "Membuat password super kuat berbasis CSPRNG (kriptografi aman) dengan entropi tinggi (huruf besar, kecil, angka, dan simbol).",
      parameters: {
        type: "object",
        properties: {
          length: {
            type: "number",
            description: "Panjang password yang diinginkan (default 16 karakter, rentang 12 - 64)"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_group_member_info",
      description: "Mencari identitas detail seorang anggota grup berdasarkan nama, nomor telepon, atau LID (mengecek nomor WhatsApp, LID, nama panggilan, kelas, fakta/catatan di memori Claryn, dan role grupnya).",
      parameters: {
        type: "object",
        properties: {
          target: {
            type: "string",
            description: "Nomor telepon, LID, atau nama anggota yang ingin dicari (contoh: 'Maul', 'Arifqi', '60602777084069', '628xxx')"
          }
        },
        required: ["target"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_academic_material",
      description: "Mengambil modul materi perkuliahan resmi (misalnya: Operasi Biner, Struktur Aljabar, Semigrup, Monoid, Grup Abel, Subgrup). Gunakan tool ini saat user bertanya seputar konsep, teori, rumus, atau definisi materi kuliah.",
      parameters: {
        type: "object",
        properties: {
          courseFolder: {
            type: "string",
            description: "Folder mata kuliah, default: 'matematika_informatika'"
          },
          fileName: {
            type: "string",
            description: "Nama file materi, default: '01_operasi_biner.md'"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_assignments",
      description: "Melihat daftar tugas kuliah Semester 3, deadline, status pengerjaan, dan soal tugas yang diberikan dosen.",
      parameters: {
        type: "object",
        properties: {
          keyword: {
            type: "string",
            description: "Mata kuliah atau kata kunci pencarian (contoh: 'Matematika Informatika', 'Operasi Biner'), atau kosongkan untuk semua tugas"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_assignment_solution",
      description: "Mengambil kunci jawaban dan pembahasan langkah-demi-langkah lengkap untuk tugas kuliah (misal: penyelesaian semigrup/monoid N dan pembuktian grup abel Z6). Gunakan tool ini saat user meminta kunci jawaban tugas atau cara mengerjakannya.",
      parameters: {
        type: "object",
        properties: {
          fileName: {
            type: "string",
            description: "Nama file pembahasan, default: 'kunci_tugas_operasi_biner.md'"
          },
          courseFolder: {
            type: "string",
            description: "Folder mata kuliah, default: 'matematika_informatika'"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_kelompok_info",
      description: "Mengambil data pembagian kelompok kuliah kelas 2IA13 Universitas Gunadarma, mencari anggota kelompok dari suatu mata kuliah (seperti AP3/COBOL), atau mencari kelompok milik mahasiswa tertentu (misal: kelompok Musa/Owner).",
      parameters: {
        type: "object",
        properties: {
          matkul: {
            type: "string",
            description: "Nama atau singkatan mata kuliah (contoh: 'COBOL', 'AP3', 'Algoritma Pemrograman 3', dll)"
          },
          studentName: {
            type: "string",
            description: "Nama mahasiswa yang dicari kelompoknya (contoh: 'Musa')"
          },
          groupNumber: {
            type: "integer",
            description: "Nomor kelompok jika ingin cek spesifik (contoh: 6)"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "scan_course_files",
      description: "Pindai seluruh daftar file mentah materi, tugas, dan kelompok perkuliahan di folder 'MATKUL 2IA13'.",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  },
  {
    type: "function",
    function: {
      name: "read_course_raw_file",
      description: "Membaca teks dari file mentah perkuliahan di folder 'MATKUL 2IA13' (misal: 'KELOMPOK/KEL ALGORITMA PEMOGRAMAN 3 (COBOL).txt', 'TUGAS/STRUKTUR ALJABAR.txt').",
      parameters: {
        type: "object",
        properties: {
          relativePath: {
            type: "string",
            description: "Path relatif file dari folder MATKUL 2IA13"
          }
        },
        required: ["relativePath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "send_file_to_chat",
      description: "Mengirimkan dokumen atau berkas file (PDF, DOCX, TXT, ZIP, JS, JSON, dll) dari dalam direktori sandbox langsung ke chat WhatsApp. Kak Musa (Owner) memiliki akses penuh ke seluruh file di folder proyek bot, sedangkan teman kampus hanya bisa menerima berkas materi perkuliahan resmi di MATKUL 2IA13 atau file presentasi.",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "Path file relatif di dalam proyek bot (contoh: 'CLARYN_AI_PRESENTATION.pdf', 'MATKUL 2IA13/TUGAS/STRUKTUR ALJABAR.txt', 'config.js')"
          },
          caption: {
            type: "string",
            description: "Keterangan atau pesan pengantar berkas yang dikirim (opsional)"
          },
          fileName: {
            type: "string",
            description: "Nama file kustom saat diterima di WhatsApp (opsional)"
          }
        },
        required: ["filePath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "send_image_to_chat",
      description: "Mengirimkan gambar atau foto dari dalam direktori bot langsung ke chat WhatsApp. Bisa digunakan untuk mengirim foto diri Claryn ('assets/claryn.jpg') atau gambar materi/grafik lain di dalam proyek.",
      parameters: {
        type: "object",
        properties: {
          imagePath: {
            type: "string",
            description: "Path gambar relatif di dalam folder proyek bot (contoh: 'assets/claryn.jpg')"
          },
          caption: {
            type: "string",
            description: "Pesan pengantar atau caption manis yang menyertai foto"
          }
        },
        required: ["imagePath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "react_to_message",
      description: "Memberikan reaksi emoticon WhatsApp langsung pada balon pesan lawan bicara untuk menunjukkan ekspresi emosional yang like-human (contoh emoji: '😂', '🔥', '🌸', '💖', '🗿', '👍', '🥺', '⚡', '☕'). WAJIB digunakan saat ingin memberikan reaksi spontan pada candaan, roasting, atau empati.",
      parameters: {
        type: "object",
        properties: {
          emoji: {
            type: "string",
            description: "Satu karakter emoji WhatsApp reaksi (contoh: '😂', '🔥', '🌸', '💖', '🗿', '👍', '🥺', '⚡')"
          }
        },
        required: ["emoji"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "send_custom_sticker",
      description: "Membuat dan langsung mengirimkan stiker WhatsApp kustom (meme text sticker) ke chat untuk meramaikan suasana tongkrongan, roasting kocak, atau mengekspresikan celetukan mahasiswa layaknya manusia nyata.",
      parameters: {
        type: "object",
        properties: {
          text: {
            type: "string",
            description: "Teks utama stiker (contoh: 'Gacor Kang!', 'Mager Bgt', 'Santai Dulu', 'Savage!', 'Aman Bro', 'Ngopi Dulu', 'Pusing Tugas')"
          },
          theme: {
            type: "string",
            enum: ["cute", "savage", "funny", "cool", "tired"],
            description: "Pilihan tema visual stiker: 'cute' (pink manis Claryn), 'savage' (merah garang), 'funny' (kuning wkwk), 'cool' (biru gelap), 'tired' (ungu santai mager)"
          }
        },
        required: ["text"]
      }
    }
  }
];

const OWNER_PROJECT_TOOLS = [
  {
    type: "function",
    function: {
      name: "read_file",
      description: "Membaca isi file di dalam folder proyek bot",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "Path file relatif terhadap root proyek, contoh: 'config.js' atau 'src/commands/menu.js'"
          }
        },
        required: ["filePath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "write_file",
      description: "Membuat file baru atau menimpa isi seluruh file di proyek bot",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "Path file relatif terhadap root proyek"
          },
          content: {
            type: "string",
            description: "Konten teks lengkap yang akan ditulis ke dalam file"
          }
        },
        required: ["filePath", "content"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "edit_file",
      description: "Mengedit file proyek dengan mencari teks tertentu dan menggantinya dengan teks baru",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "Path file relatif"
          },
          findText: {
            type: "string",
            description: "Teks lama yang ingin dicari dan diganti"
          },
          replaceText: {
            type: "string",
            description: "Teks baru pengganti"
          }
        },
        required: ["filePath", "findText", "replaceText"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "delete_file",
      description: "Menghapus file tertentu di dalam folder proyek",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "Path file yang ingin dihapus"
          }
        },
        required: ["filePath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "create_dir",
      description: "Membuat folder atau direktori baru di dalam direktori sandbox proyek bot (khusus Kak Musa / Owner)",
      parameters: {
        type: "object",
        properties: {
          dirPath: {
            type: "string",
            description: "Path folder relatif yang ingin dibuat (contoh: 'scratch/test_dir' atau 'src/backup')"
          }
        },
        required: ["dirPath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "list_dir",
      description: "Melihat daftar file dan folder di dalam proyek",
      parameters: {
        type: "object",
        properties: {
          dirPath: {
            type: "string",
            description: "Path folder relatif, kosongkan ('') untuk melihat root proyek"
          }
        }
      }
    }
  },
  {
    type: "function",
    function: {
      name: "search_code",
      description: "Mencari kata kunci atau potongan kode di seluruh file proyek",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Kata kunci atau teks yang dicari"
          }
        },
        required: ["query"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "check_code_syntax",
      description: "Memeriksa sintaks file kode JavaScript atau struktur JSON untuk memvalidasi tidak ada syntax error sebelum dijalankan atau setelah diedit/diperbaiki (Self-Repair Diagnostic khusus Kak Musa / Owner).",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "Path file relatif yang ingin diperiksa sintaksnya (contoh: 'src/commands/menu.js', 'src/services/aiService.js')"
          }
        },
        required: ["filePath"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "execute_terminal_command",
      description: "Menjalankan perintah shell/terminal (Node.js, npm, git, powershell, cmd) langsung di dalam direktori root proyek sandbox (c:\\BOTWATSAP) khusus untuk Kak Musa (Owner). Memungkinkan Claryn melakukan tes script mandiri, cek git status, menjalankan diagnostik, dan self-repair.",
      parameters: {
        type: "object",
        properties: {
          command: {
            type: "string",
            description: "Perintah terminal yang akan dijalankan (contoh: 'node -v', 'git status', 'npm test', 'node scratch/test.js')"
          },
          timeoutMs: {
            type: "number",
            description: "Batas waktu eksekusi dalam milidetik (default: 15000, maksimal 60000)"
          }
        },
        required: ["command"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "get_system_health",
      description: "Mengecek status kesehatan sistem bot secara menyeluruh: penggunaan RAM, uptime, versi Node.js, status direktori database, OS, dan CPU (khusus Kak Musa / Owner).",
      parameters: {
        type: "object",
        properties: {}
      }
    }
  }
];

module.exports = { PUBLIC_TOOLS, OWNER_PROJECT_TOOLS };
