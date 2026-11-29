# Mengapa isbn ditolak? 
Karena properti isbn tidak didefinisikan  di dalam CreateBookDto.

# Opsi mana yang menyebabkannya? 
forbidNonWhitelisted: true.
Jika hanya whitelist: true, isbn akan dihapus diam-diam tanpa error dengan tambahan forbidNonWhitelisted: true, request langsung ditolak dengan status 400.