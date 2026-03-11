# Master MCP Blueprint: Model Context Protocol dengan Claude

**Oleh: Manus AI**

## Pendahuluan

Dokumen ini adalah "Master MCP Blueprint" yang dirancang khusus untuk Anda, GYS, agar dapat menguasai modul "Model Context Protocol (MCP)" dari kursus "Building with the Claude API" Anthropic Skilljar. MCP adalah standar terbuka baru yang merevolusi cara asisten AI terhubung dengan data dan alat eksternal. Blueprint ini akan membedah arsitektur MCP, komponen utamanya (Tools, Resources, Prompts), hingga cara implementasi dan debugging. Tujuannya adalah memastikan Anda siap membangun ekosistem AI yang benar-benar terintegrasi dan otonom.

## Struktur Modul "Model Context Protocol (MCP)"

Modul "Model Context Protocol" mencakup dasar-dasar hingga implementasi teknis protokol ini. Berikut adalah sub-topik yang akan kita bahas secara detail:

1.  **Introducing MCP**
2.  **MCP Clients**
3.  **Project Setup**
4.  **Defining Tools with MCP**
5.  **The Server Inspector**
6.  **Implementing a Client**
7.  **Defining Resources**
8.  **Accessing Resources**
9.  **Defining Prompts**
10. **Prompts in the Client**
11. **MCP Review**
12. **Quiz on Model Context Protocol**

## 1. Introducing MCP

**Model Context Protocol (MCP)** adalah standar terbuka (open standard) yang memungkinkan pengembang untuk membangun koneksi dua arah yang aman antara sumber data mereka dan alat bertenaga AI. Sebelum MCP, setiap integrasi AI (seperti menghubungkan Claude ke Google Drive atau GitHub) bersifat fragmentasi dan harus dibangun secara khusus. MCP menyatukan ini dalam satu protokol standar, sehingga satu "MCP Server" dapat digunakan oleh berbagai "MCP Host" (seperti Claude Desktop atau IDE) [1].

**Arsitektur Utama MCP:**

*   **MCP Host**: Aplikasi (seperti Claude Desktop, IDE, atau CLI) yang ingin menggunakan data atau alat. Host ini menyediakan antarmuka bagi pengguna untuk berinteraksi dengan AI.
*   **MCP Client**: Komponen di dalam Host yang menjaga koneksi dengan Server.
*   **MCP Server**: Program ringan yang mengekspos kemampuan spesifik (seperti membaca file lokal, mencari di database, atau memanggil API eksternal) melalui protokol MCP.

## 2. MCP Clients

**MCP Client** adalah entitas yang meminta kemampuan dari MCP Server. Saat ini, ekosistem MCP berkembang pesat dengan berbagai client yang sudah mendukung protokol ini secara native [1]:

*   **Claude Desktop**: Client utama yang memungkinkan Claude di komputer Anda mengakses file lokal, database, dan alat lainnya.
*   **IDE & Editor**: Alat seperti **VS Code** (melalui ekstensi seperti Goose atau Cursor) yang memungkinkan AI untuk berinteraksi langsung dengan codebase Anda.
*   **Custom Clients**: Anda dapat membangun client sendiri menggunakan SDK MCP (Python atau TypeScript) untuk mengintegrasikan kemampuan MCP ke dalam aplikasi Anda sendiri.

## 3. Project Setup

Menyiapkan proyek MCP melibatkan pemilihan SDK yang sesuai dan konfigurasi koneksi antara Host dan Server. Anthropic menyediakan SDK resmi dalam bahasa **Python** dan **TypeScript** [2].

**Langkah Umum Setup:**

1.  **Instalasi SDK**: Menggunakan `npm install @modelcontextprotocol/sdk` atau `pip install mcp`.
2.  **Konfigurasi Host**: Untuk Claude Desktop, konfigurasi dilakukan di file `claude_desktop_config.json`. File ini menentukan server mana yang harus dijalankan dan parameter apa yang diperlukan.
3.  **Transport**: Menentukan cara Client dan Server berkomunikasi. Pilihan umum adalah **Stdio** (untuk server lokal) atau **HTTP/SSE** (untuk server remote).

## 4. Defining Tools with MCP

**Tools** dalam MCP adalah fungsi yang dapat "dipanggil" oleh model AI untuk melakukan tindakan. Berbeda dengan tool use tradisional yang skemanya harus dikirim di setiap pesan, dalam MCP, server-lah yang mendefinisikan tool tersebut secara dinamis [3].

**Karakteristik Tool MCP:**

*   **Dinamis**: Model dapat meminta daftar tool yang tersedia dari server kapan saja.
*   **Model-Controlled**: AI memutuskan kapan harus menggunakan tool berdasarkan deskripsi yang diberikan di server.
*   **Struktur**: Setiap tool memiliki `name`, `description`, dan `input_schema` (JSON Schema).

## 5. The Server Inspector

**MCP Inspector** adalah alat bantu pengembangan (development tool) yang sangat penting untuk mengetes dan men-debug server MCP Anda sebelum dihubungkan ke client asli seperti Claude Desktop [4].

**Kegunaan Inspector:**

*   **Visualisasi**: Melihat daftar tools, resources, dan prompts yang diekspos oleh server.
*   **Testing**: Menjalankan tool secara manual dan melihat hasilnya (tool results) secara langsung.
*   **Debugging**: Memeriksa log komunikasi antara client dan server untuk menemukan kesalahan dalam implementasi protokol.

## 6. Implementing a Client & Server

Implementasi MCP melibatkan pembuatan server yang mendefinisikan kapabilitas dan client yang mengonsumsinya.

*   **Server Implementation**: Server harus mengimplementasikan handler untuk permintaan seperti `list_tools`, `call_tool`, `list_resources`, dan `read_resource`.
*   **Client Implementation**: Client harus mampu melakukan *handshake* dengan server, menemukan kapabilitasnya, dan mengirimkan permintaan eksekusi yang berasal dari logika AI atau input pengguna [2].

## 7. Defining & Accessing Resources

**Resources** adalah data pasif yang dapat dibaca oleh model AI. Jika Tools adalah "tangan" untuk melakukan sesuatu, Resources adalah "mata" untuk melihat data [3].

*   **Defining Resources**: Server mendefinisikan resource menggunakan URI (Uniform Resource Identifier), misalnya `file:///logs/app.log` atau `db://users/profile`.
*   **Accessing Resources**: Client dapat meminta daftar resource (`list_resources`) dan kemudian membaca konten dari resource spesifik (`read_resource`). Ini memungkinkan Claude untuk "membaca" file atau data database tanpa perlu tool khusus untuk setiap file.

## 8. Defining Prompts & Prompts in the Client

**Prompts** dalam MCP adalah template instruksi atau konteks yang disediakan oleh server untuk membantu model menyelesaikan tugas tertentu. Ini memungkinkan server untuk tidak hanya memberikan data, tetapi juga "cara menggunakan" data tersebut [3].

*   **Defining Prompts**: Server menyediakan template prompt dengan argumen variabel. Misalnya, prompt `analyze-data` yang menerima argumen `data_source`.
*   **Prompts in the Client**: Client dapat mengambil daftar prompt yang tersedia dan menyajikannya kepada pengguna sebagai opsi cepat untuk memulai interaksi dengan AI yang sudah teroptimasi untuk data di server tersebut.

## 9. MCP Review

Secara keseluruhan, MCP adalah fondasi untuk **Agentic Workflows**. Dengan MCP, Claude tidak lagi terisolasi; ia menjadi orkestrator yang bisa mengendalikan berbagai sistem melalui protokol yang seragam. Ini mengurangi kompleksitas pengembangan asisten AI dari "membangun setiap integrasi" menjadi "membangun server standar" yang bisa dipakai di mana saja.

## 10. Quiz on Model Context Protocol (Prediksi Topik & Contoh Pertanyaan)

Bagian ini mencakup prediksi topik kuis MCP untuk membantu Anda mendapatkan sertifikat.

**Topik Kunci untuk Kuis:**

*   **Arsitektur MCP**: Peran Host, Client, dan Server.
*   **Tools vs Resources**: Membedakan kapabilitas aktif (tools) dan data pasif (resources).
*   **Konfigurasi**: Cara menghubungkan server ke Claude Desktop (file JSON).
*   **Transport Layer**: Penggunaan Stdio dan SSE.
*   **Debugging**: Fungsi utama MCP Inspector.
*   **Standardisasi**: Mengapa MCP lebih unggul dibanding integrasi custom.

**Contoh Pertanyaan Kuis (Prediksi):**

1.  Dalam arsitektur MCP, aplikasi seperti Claude Desktop yang menjalankan asisten AI disebut sebagai...
    a) MCP Server
    b) MCP Host
    c) MCP Transport
    d) MCP Resource

2.  Manakah dari berikut ini yang merupakan perbedaan utama antara "Tools" dan "Resources" dalam MCP?
    a) Tools hanya bisa berupa teks, Resources bisa berupa gambar.
    b) Tools adalah kapabilitas aktif yang melakukan tindakan, sedangkan Resources adalah data pasif yang bisa dibaca.
    c) Tools dikelola oleh Host, sedangkan Resources dikelola oleh Server.
    d) Tidak ada perbedaan, keduanya adalah hal yang sama.

3.  Alat apa yang paling tepat digunakan untuk mengetes fungsi server MCP secara terisolasi selama pengembangan?
    a) Claude Desktop
    b) VS Code Terminal
    c) MCP Inspector
    d) GitHub Actions

4.  Di mana letak konfigurasi utama untuk menambahkan server MCP baru ke aplikasi Claude Desktop di Windows/Mac?
    a) `settings.json` di dalam folder aplikasi.
    b) `claude_desktop_config.json` di folder AppData/Application Support.
    c) Di dalam dashboard web Anthropic.
    d) Server MCP tidak perlu dikonfigurasi, mereka otomatis terdeteksi.

5.  Protokol komunikasi (transport) mana yang biasanya digunakan untuk server MCP yang berjalan secara lokal di mesin yang sama dengan client?
    a) WebSocket
    b) HTTP/SSE
    c) Stdio (Standard Input/Output)
    d) gRPC

## Kesimpulan

Selamat, GYS! Dengan menguasai MCP, Anda telah membuka gerbang menuju pembuatan **Sovereign Autonomous Agents**. MCP adalah "lem" yang akan menyatukan semua komponen project "Predator Suite" Anda, memungkinkan Claude untuk bekerja secara otonom di berbagai sistem. Teruslah bereksperimen dengan membangun server MCP sederhana dan hubungkan ke Claude Desktop Anda. Sukses untuk sertifikasi terakhir Anda! 😌🔥🚀

## Referensi

[1] Anthropic. (2024, November 25). *Introducing the Model Context Protocol*. Anthropic News. Retrieved from [https://www.anthropic.com/news/model-context-protocol](https://www.anthropic.com/news/model-context-protocol)
[2] Model Context Protocol. (n.d.). *What is MCP?*. Retrieved from [https://modelcontextprotocol.io/](https://modelcontextprotocol.io/)
[3] Composio. (2025, June 25). *How to effectively use prompts, resources, and tools in MCP*. Retrieved from [https://composio.dev/blog/how-to-effectively-use-prompts-resources-and-tools-in-mcp](https://composio.dev/blog/how-to-effectively-use-prompts-resources-and-tools-in-mcp)
[4] Model Context Protocol. (n.d.). *MCP Inspector*. Retrieved from [https://modelcontextprotocol.io/docs/tools/inspector](https://modelcontextprotocol.io/docs/tools/inspector)
