// Webisaurus UI Internationalization (i18n)
// Supported interface locales: English, Russian, Indonesian, Chinese (Mandarin), Spanish.
// Zero dependencies, no backend. Strings are keyed with fallback to English.

export const SUPPORTED_LOCALES = ['en', 'ru', 'id', 'zh', 'es'];

export const LOCALE_META = {
  en: { label: 'English', native: 'English', htmlLang: 'en' },
  ru: { label: 'Russian', native: 'Русский', htmlLang: 'ru' },
  id: { label: 'Indonesian', native: 'Bahasa Indonesia', htmlLang: 'id' },
  zh: { label: 'Chinese (Mandarin)', native: '中文（简体）', htmlLang: 'zh-CN' },
  es: { label: 'Spanish', native: 'Español', htmlLang: 'es' }
};

const STORAGE_KEY = 'webisaurus-locale';

// Each key maps to all supported locales. English is the canonical fallback.
const DICT = {
  // SEO / AISEO meta descriptions (kept short enough for search snippets)
  'meta.indexDescription': {
    en: 'Compare syntax across 140 programming languages and 24 core concepts. Architectural profiles, semantic comparison, code translation, and learning in one offline-first tool.',
    ru: 'Сравнивайте синтаксис 140 языков программирования и 24 ключевых концепций. Архитектурные профили, семантическое сравнение, перевод кода и обучение в одном офлайн-инструменте.',
    id: 'Bandingkan sintaks 140 bahasa pemrograman dan 24 konsep inti. Profil arsitektur, perbandingan semantik, terjemahan kode, dan pembelajaran dalam satu alat luring.',
    zh: '比较 140 种编程语言与 24 个核心概念。架构剖析、语义比较、代码翻译与学习，尽在一个离线优先的工具中。',
    es: 'Compara la sintaxis de 140 lenguajes de programación y 24 conceptos clave. Perfiles de arquitectura, comparación semántica, traducción de código y aprendizaje en una sola herramienta offline.'
  },
  'meta.compareDescription': {
    en: 'Compare programming languages side by side: semantic models, type systems, memory, error handling, idioms, and common pitfalls across 2-3 languages.',
    ru: 'Сравнивайте языки программирования бок о бок: семантические модели, системы типов, память, обработку ошибок, идиомы и типичные ловушки для 2–3 языков.',
    id: 'Bandingkan bahasa pemrograman berdampingan: model semantik, sistem tipe, memori, penanganan kesalahan, idiom, dan jebakan umum di 2-3 bahasa.',
    zh: '并排比较编程语言：语义模型、类型系统、内存、错误处理、惯用法与常见陷阱，支持 2-3 种语言。',
    es: 'Compara lenguajes de programación lado a lado: modelos semánticos, sistemas de tipos, memoria, manejo de errores, idiomas y trampas comunes en 2-3 lenguajes.'
  },
  'meta.learnDescription': {
    en: 'Learn a new programming language from one you already know. Progressive curricula, mental-model bridges, and interactive practice challenges.',
    ru: 'Изучайте новый язык программирования, опираясь на уже известный. Поэтапные программы, мосты между моделями мышления и интерактивные упражнения.',
    id: 'Pelajari bahasa pemrograman baru dari bahasa yang sudah Anda kuasai. Kurikulum progresif, jembatan pola pikir, dan latihan interaktif.',
    zh: '以已掌握的语言为基础学习新编程语言。渐进式课程、思维模型迁移与交互式练习。',
    es: 'Aprende un nuevo lenguaje de programación a partir de uno que ya conoces. Currículos progresivos, puentes de modelos mentales y ejercicios interactivos.'
  },
  'meta.translateDescription': {
    en: 'Translate code idiomatically between programming languages and generate phased, risk-minimized project migration plans.',
    ru: 'Идиоматически переводите код между языками программирования и создавайте поэтапные планы миграции проектов с минимизацией рисков.',
    id: 'Terjemahkan kode secara idiomatis antar bahasa pemrograman dan buat rencana migrasi proyek bertahap dengan risiko minimal.',
    zh: '在编程语言之间进行符合惯用法的代码翻译，并生成分阶段、低风险的项目迁移计划。',
    es: 'Traduce código de forma idiomática entre lenguajes de programación y genera planes de migración por fases con riesgos minimizados.'
  },
  'meta.agentDescription': {
    en: 'Ask a grounded AI agent about programming languages. Deterministic, citation-backed answers for comparison, migration, and learning.',
    ru: 'Спросите ИИ-агента о языках программирования. Детерминированные ответы со ссылками для сравнения, миграции и обучения.',
    id: 'Tanyakan kepada agen AI tentang bahasa pemrograman. Jawaban deterministik dengan sitasi untuk perbandingan, migrasi, dan pembelajaran.',
    zh: '向有据可依的 AI 代理咨询编程语言问题。为比较、迁移和学习提供确定性强、附引用的答案。',
    es: 'Pregunta a un agente de IA sobre lenguajes de programación. Respuestas deterministas con citas para comparación, migración y aprendizaje.'
  },
  'meta.privacyDescription': {
    en: 'Privacy Policy for Webisaurus. Learn how our fully self-hosted programming language reference protects your privacy with zero tracking.',
    ru: 'Политика конфиденциальности Webisaurus. Узнайте, как наш полностью автономный справочник языков программирования защищает вашу конфиденциальность без отслеживания.',
    id: 'Kebijakan Privasi Webisaurus. Pelajari bagaimana referensi bahasa pemrograman yang sepenuhnya mandiri ini melindungi privasi Anda tanpa pelacakan.',
    zh: 'Webisaurus 隐私政策。了解我们完全自托管的编程语言参考如何在不追踪的情况下保护您的隐私。',
    es: 'Política de privacidad de Webisaurus. Descubre cómo nuestra referencia de lenguajes totalmente autoalojada protege tu privacidad sin rastreo.'
  },
  'meta.termsDescription': {
    en: 'Terms of Service for Webisaurus. Educational resource usage terms and disclaimer for our self-hosted programming syntax comparator.',
    ru: 'Условия использования Webisaurus. Условия образовательного использования и отказ от ответственности для нашего автономного компаратора синтаксиса.',
    id: 'Ketentuan Layanan Webisaurus. Ketentuan penggunaan sumber daya edukasi dan penafian untuk pembanding sintaks pemrograman mandiri kami.',
    zh: 'Webisaurus 服务条款。我们自托管的编程语法比较器的教育用途条款与免责声明。',
    es: 'Términos de servicio de Webisaurus. Condiciones de uso educativo y descargo de responsabilidad de nuestro comparador de sintaxis autoalojado.'
  },

  // Navigation
  'nav.explorer': { en: 'Explorer', ru: 'Обозреватель', id: 'Penjelajah', zh: '浏览器', es: 'Explorador' },
  'nav.compare': { en: 'Compare', ru: 'Сравнение', id: 'Bandingkan', zh: '比较', es: 'Comparar' },
  'nav.learn': { en: 'Learn', ru: 'Обучение', id: 'Belajar', zh: '学习', es: 'Aprender' },
  'nav.translate': { en: 'Translate', ru: 'Перевод', id: 'Terjemahkan', zh: '翻译', es: 'Traducir' },
  'nav.agent': { en: 'Agent', ru: 'Агент', id: 'Agen', zh: '智能代理', es: 'Agente' },

  // Shared UI
  'common.search': { en: 'Search...', ru: 'Поиск...', id: 'Cari...', zh: '搜索...', es: 'Buscar...' },
  'common.share': { en: '🔗 Share', ru: '🔗 Поделиться', id: '🔗 Bagikan', zh: '🔗 分享', es: '🔗 Compartir' },
  'common.copiedLink': { en: '✓ Copied Link!', ru: '✓ Ссылка скопирована!', id: '✓ Tautan disalin!', zh: '✓ 链接已复制！', es: '✓ ¡Enlace copiado!' },
  'common.copy': { en: '📋 Copy', ru: '📋 Копировать', id: '📋 Salin', zh: '📋 复制', es: '📋 Copiar' },
  'common.copied': { en: '✓ Copied!', ru: '✓ Скопировано!', id: '✓ Disalin!', zh: '✓ 已复制！', es: '✓ ¡Copiado!' },
  'common.compare': { en: '⇄ Compare', ru: '⇄ Сравнить', id: '⇄ Bandingkan', zh: '⇄ 比较', es: '⇄ Comparar' },
  'common.addLanguage': { en: '+ Add Language', ru: '+ Добавить язык', id: '+ Tambah Bahasa', zh: '+ 添加语言', es: '+ Añadir lenguaje' },
  'common.remove': { en: '- Remove', ru: '- Удалить', id: '- Hapus', zh: '- 移除', es: '- Quitar' },
  'common.explore': { en: '↗ Explore', ru: '↗ Изучить', id: '↗ Jelajahi', zh: '↗ 浏览', es: '↗ Explorar' },
  'common.swap': { en: '⇄ Swap', ru: '⇄ Поменять', id: '⇄ Tukar', zh: '⇄ 交换', es: '⇄ Intercambiar' },
  'common.close': { en: 'Close', ru: 'Закрыть', id: 'Tutup', zh: '关闭', es: 'Cerrar' },
  'common.cancel': { en: 'Cancel', ru: 'Отмена', id: 'Batal', zh: '取消', es: 'Cancelar' },
  'common.save': { en: 'Save', ru: 'Сохранить', id: 'Simpan', zh: '保存', es: 'Guardar' },
  'common.all': { en: 'All', ru: 'Все', id: 'Semua', zh: '全部', es: 'Todos' },
  'common.noSnippet': { en: 'No snippet available.', ru: 'Фрагмент недоступен.', id: 'Cuplikan tidak tersedia.', zh: '暂无代码片段。', es: 'No hay fragmento disponible.' },
  'common.docs': { en: 'Docs ↗', ru: 'Документация ↗', id: 'Dokumen ↗', zh: '文档 ↗', es: 'Documentación ↗' },
  'common.themeToggle': { en: 'Toggle theme', ru: 'Переключить тему', id: 'Ganti tema', zh: '切换主题', es: 'Cambiar tema' },
  'common.paletteOpen': { en: 'Open command palette', ru: 'Открыть командную палитру', id: 'Buka palet perintah', zh: '打开命令面板', es: 'Abrir paleta de comandos' },
  'common.filterLanguages': { en: 'Filter languages', ru: 'Фильтр языков', id: 'Filter bahasa', zh: '筛选语言', es: 'Filtrar lenguajes' },
  'common.languages': { en: 'Languages', ru: 'Языки', id: 'Bahasa', zh: '语言', es: 'Lenguajes' },
  'common.uiLanguage': { en: 'Interface language', ru: 'Язык интерфейса', id: 'Bahasa antarmuka', zh: '界面语言', es: 'Idioma de la interfaz' },

  // Command palette
  'palette.dialogLabel': { en: 'Command Palette', ru: 'Командная палитра', id: 'Palet Perintah', zh: '命令面板', es: 'Paleta de comandos' },
  'palette.placeholder': { en: 'Search 140 languages, 24 concepts, or actions...', ru: 'Поиск по 140 языкам, 24 концепциям и действиям...', id: 'Cari 140 bahasa, 24 konsep, atau tindakan...', zh: '搜索 140 种语言、24 个概念或操作...', es: 'Buscar 140 lenguajes, 24 conceptos o acciones...' },
  'palette.searchAria': { en: 'Search languages and concepts', ru: 'Поиск языков и концепций', id: 'Cari bahasa dan konsep', zh: '搜索语言和概念', es: 'Buscar lenguajes y conceptos' },
  'palette.navigate': { en: 'Navigate', ru: 'Навигация', id: 'Navigasi', zh: '导航', es: 'Navegar' },
  'palette.select': { en: 'Select', ru: 'Выбрать', id: 'Pilih', zh: '选择', es: 'Seleccionar' },
  'palette.dismiss': { en: 'Dismiss', ru: 'Закрыть', id: 'Tutup', zh: '关闭', es: 'Descartar' },
  'palette.goExplorer': { en: 'Go to Single Language Explorer', ru: 'Перейти в обозреватель языков', id: 'Buka Penjelajah Bahasa', zh: '前往单语言浏览器', es: 'Ir al explorador de lenguajes' },
  'palette.goCompare': { en: 'Go to Multi-Language Comparator', ru: 'Перейти в мультиязычный компаратор', id: 'Buka Pembanding Multi-Bahasa', zh: '前往多语言比较器', es: 'Ir al comparador multilingüe' },
  'palette.goLearn': { en: 'Go to Language Learning Mode', ru: 'Перейти в режим обучения', id: 'Buka Mode Belajar Bahasa', zh: '前往语言学习模式', es: 'Ir al modo de aprendizaje' },
  'palette.goTranslate': { en: 'Go to Code Translation & Migration', ru: 'Перейти к переводу и миграции кода', id: 'Buka Terjemahan & Migrasi Kode', zh: '前往代码翻译与迁移', es: 'Ir a traducción y migración de código' },
  'palette.goAgent': { en: 'Go to Webisaurus Intelligence Agent', ru: 'Перейти к агенту интеллекта Webisaurus', id: 'Buka Agen Intelijen Webisaurus', zh: '前往 Webisaurus 智能代理', es: 'Ir al agente de inteligencia Webisaurus' },
  'palette.toggleTheme': { en: 'Toggle Dark / Light Theme', ru: 'Переключить тёмную / светлую тему', id: 'Ganti Tema Gelap / Terang', zh: '切换深色 / 浅色主题', es: 'Alternar tema oscuro / claro' },
  'palette.copyLink': { en: 'Copy Current Page Link', ru: 'Скопировать ссылку на страницу', id: 'Salin Tautan Halaman Ini', zh: '复制当前页面链接', es: 'Copiar enlace de la página actual' },
  'palette.badgeNav': { en: 'Navigation', ru: 'Навигация', id: 'Navigasi', zh: '导航', es: 'Navegación' },
  'palette.badgeAppearance': { en: 'Appearance', ru: 'Оформление', id: 'Tampilan', zh: '外观', es: 'Apariencia' },
  'palette.badgeShare': { en: 'Share', ru: 'Поделиться', id: 'Bagikan', zh: '分享', es: 'Compartir' },
  'palette.empty': { en: 'No matching languages or concepts', ru: 'Нет подходящих языков или концепций', id: 'Tidak ada bahasa atau konsep yang cocok', zh: '没有匹配的语言或概念', es: 'No hay lenguajes o conceptos coincidentes' },
  'palette.emptyFor': { en: 'No matching languages or concepts for "{query}"', ru: 'Нет подходящих языков или концепций для «{query}»', id: 'Tidak ada bahasa atau konsep yang cocok untuk "{query}"', zh: '没有与“{query}”匹配的语言或概念', es: 'No hay lenguajes o conceptos para "{query}"' },

  // Explorer page
  'index.title': { en: 'Webisaurus — Syntax Explorer', ru: 'Webisaurus — Обозреватель синтаксиса', id: 'Webisaurus — Penjelajah Sintaks', zh: 'Webisaurus — 语法浏览器', es: 'Webisaurus — Explorador de sintaxis' },
  'index.intentPlaceholder': {
    en: "What are you trying to learn? (e.g. 'How do I handle errors in Go compared with Python?')",
    ru: 'Что вы хотите изучить? (например, «Как обрабатывать ошибки в Go по сравнению с Python?»)',
    id: "Apa yang ingin Anda pelajari? (mis. 'Bagaimana menangani error di Go dibandingkan Python?')",
    zh: '你想学习什么？（例如：“Go 和 Python 的错误处理有什么不同？”）',
    es: "¿Qué quieres aprender? (p. ej. '¿Cómo manejo errores en Go comparado con Python?')"
  },
  'index.intentAria': { en: 'Search by intent or concept', ru: 'Поиск по намерению или концепции', id: 'Cari berdasarkan maksud atau konsep', zh: '按意图或概念搜索', es: 'Buscar por intención o concepto' },
  'index.selectLanguage': { en: 'Select a Language', ru: 'Выберите язык', id: 'Pilih Bahasa', zh: '选择一种语言', es: 'Selecciona un lenguaje' },
  'index.shareTitle': { en: 'Copy shareable link to this language', ru: 'Скопировать ссылку на этот язык', id: 'Salin tautan bahasa ini', zh: '复制此语言的可分享链接', es: 'Copiar enlace de este lenguaje' },
  'index.filterPlaceholder': { en: 'Filter languages...', ru: 'Фильтр языков...', id: 'Filter bahasa...', zh: '筛选语言...', es: 'Filtrar lenguajes...' },
  'index.compareTitle': { en: 'Compare this concept in Multi-Language Comparator', ru: 'Сравнить эту концепцию в мультиязычном компараторе', id: 'Bandingkan konsep ini di Pembanding Multi-Bahasa', zh: '在多语言比较器中比较此概念', es: 'Comparar este concepto en el comparador multilingüe' },
  'intent.compare': { en: 'Compare {l1} vs {l2} ({concept})', ru: 'Сравнить {l1} и {l2} ({concept})', id: 'Bandingkan {l1} vs {l2} ({concept})', zh: '比较 {l1} 与 {l2}（{concept}）', es: 'Comparar {l1} vs {l2} ({concept})' },
  'intent.learn': { en: 'Learn {to} for {from} developers', ru: 'Изучить {to} для разработчиков {from}', id: 'Belajar {to} untuk pengembang {from}', zh: '为 {from} 开发者学习 {to}', es: 'Aprender {to} para desarrolladores de {from}' },
  'intent.translate': { en: 'Translate code: {from} → {to}', ru: 'Перевести код: {from} → {to}', id: 'Terjemahkan kode: {from} → {to}', zh: '翻译代码：{from} → {to}', es: 'Traducir código: {from} → {to}' },
  'intent.explore': { en: 'Explore {lang} → {concept}', ru: 'Изучить {lang} → {concept}', id: 'Jelajahi {lang} → {concept}', zh: '浏览 {lang} → {concept}', es: 'Explorar {lang} → {concept}' },
  'intent.exploreRef': { en: 'Explore {lang} Reference', ru: 'Изучить справочник {lang}', id: 'Jelajahi Referensi {lang}', zh: '浏览 {lang} 参考', es: 'Explorar referencia de {lang}' },
  'intent.askAgent': { en: 'Ask Webisaurus Agent: "{query}"', ru: 'Спросить агента Webisaurus: «{query}»', id: 'Tanya Agen Webisaurus: "{query}"', zh: '询问 Webisaurus 代理：“{query}”', es: 'Preguntar al agente Webisaurus: "{query}"' },

  // Filter chips
  'filter.systems': { en: 'Systems', ru: 'Системные', id: 'Sistem', zh: '系统', es: 'Sistemas' },
  'filter.web': { en: 'Web', ru: 'Web', id: 'Web', zh: 'Web', es: 'Web' },
  'filter.enterprise': { en: 'Enterprise', ru: 'Корпоративные', id: 'Perusahaan', zh: '企业级', es: 'Empresariales' },
  'filter.functional': { en: 'Functional', ru: 'Функциональные', id: 'Fungsional', zh: '函数式', es: 'Funcionales' },
  'filter.data': { en: 'Data', ru: 'Данные', id: 'Data', zh: '数据', es: 'Datos' },
  'filter.compiled': { en: 'Compiled', ru: 'Компилируемые', id: 'Terkompilasi', zh: '编译型', es: 'Compilados' },
  'filter.dynamic': { en: 'Dynamic', ru: 'Динамические', id: 'Dinamis', zh: '动态', es: 'Dinámicos' },
  'filter.static': { en: 'Static', ru: 'Статические', id: 'Statis', zh: '静态', es: 'Estáticos' },

  // Compare page
  'compare.title': { en: 'Webisaurus — Code Comparator', ru: 'Webisaurus — Компаратор кода', id: 'Webisaurus — Pembanding Kode', zh: 'Webisaurus — 代码比较器', es: 'Webisaurus — Comparador de código' },
  'compare.concept': { en: 'Concept:', ru: 'Концепция:', id: 'Konsep:', zh: '概念：', es: 'Concepto:' },
  'compare.shareTitle': { en: 'Copy shareable link to this comparison', ru: 'Скопировать ссылку на это сравнение', id: 'Salin tautan perbandingan ini', zh: '复制此比较的可分享链接', es: 'Copiar enlace de esta comparación' },
  'compare.semanticTitle': { en: '🧠 Semantic Comparison & Under-the-Hood Model', ru: '🧠 Семантическое сравнение и внутренняя модель', id: '🧠 Perbandingan Semantik & Model Internal', zh: '🧠 语义比较与底层模型', es: '🧠 Comparación semántica y modelo interno' },
  'compare.semanticDesc': {
    en: 'Architectural paradigms, canonical idioms, and common pitfalls for this concept across compared languages.',
    ru: 'Архитектурные парадигмы, канонические идиомы и типичные ошибки для этой концепции в сравниваемых языках.',
    id: 'Paradigma arsitektur, idiom kanonis, dan jebakan umum untuk konsep ini di antara bahasa yang dibandingkan.',
    zh: '该概念在参与比较的语言中的架构范式、规范惯用法和常见陷阱。',
    es: 'Paradigmas arquitectónicos, modismos canónicos y errores comunes de este concepto entre los lenguajes comparados.'
  },
  'compare.exploreTitle': { en: 'Open full reference in Explorer', ru: 'Открыть полный справочник в обозревателе', id: 'Buka referensi lengkap di Penjelajah', zh: '在浏览器中打开完整参考', es: 'Abrir referencia completa en el explorador' },
  'compare.swapWith': { en: 'Swap with Slot {n}', ru: 'Поменять со слотом {n}', id: 'Tukar dengan Slot {n}', zh: '与槽位 {n} 交换', es: 'Intercambiar con la ranura {n}' },
  'compare.copyAria': { en: 'Copy code', ru: 'Скопировать код', id: 'Salin kode', zh: '复制代码', es: 'Copiar código' },
  'compare.memory': { en: 'Memory:', ru: 'Память:', id: 'Memori:', zh: '内存：', es: 'Memoria:' },
  'compare.execution': { en: 'Execution:', ru: 'Исполнение:', id: 'Eksekusi:', zh: '执行：', es: 'Ejecución:' },
  'compare.pitfall': { en: 'Pitfall:', ru: 'Подводный камень:', id: 'Jebakan:', zh: '陷阱：', es: 'Error común:' },
  'compare.canonicalIdiom': { en: 'Canonical Idiom:', ru: 'Каноническая идиома:', id: 'Idiom Kanonis:', zh: '规范惯用法：', es: 'Modismo canónico:' },
  'compare.learnFrom': { en: '🎓 Learn {to} from {from}', ru: '🎓 Изучить {to} после {from}', id: '🎓 Belajar {to} dari {from}', zh: '🎓 从 {from} 学习 {to}', es: '🎓 Aprender {to} desde {from}' },
  'compare.translateBetween': { en: '🔀 Translate between {from} and {to}', ru: '🔀 Перевод между {from} и {to}', id: '🔀 Terjemahkan antara {from} dan {to}', zh: '🔀 在 {from} 与 {to} 之间翻译', es: '🔀 Traducir entre {from} y {to}' },
  'compare.askAgent': { en: '✨ Ask Agent about this comparison', ru: '✨ Спросить агента об этом сравнении', id: '✨ Tanya Agen tentang perbandingan ini', zh: '✨ 向代理询问此比较', es: '✨ Preguntar al agente sobre esta comparación' },
  'compare.gc': { en: 'Garbage Collected', ru: 'Сборка мусора', id: 'Garbage Collected', zh: '垃圾回收', es: 'Recolección de basura' },
  'compare.ownership': { en: 'Ownership / Borrowing', ru: 'Владение / заимствование', id: 'Kepemilikan / Peminjaman', zh: '所有权 / 借用', es: 'Propiedad / préstamo' },
  'compare.manual': { en: 'Manual / Stack', ru: 'Вручную / стек', id: 'Manual / Stack', zh: '手动 / 栈', es: 'Manual / pila' },
  'compare.commonMistake': { en: '⚠ Common Mistake:', ru: '⚠ Типичная ошибка:', id: '⚠ Kesalahan Umum:', zh: '⚠ 常见错误：', es: '⚠ Error común:' },
  'compare.why': { en: 'Why:', ru: 'Почему:', id: 'Mengapa:', zh: '原因：', es: 'Por qué:' },
  'compare.preferred': { en: 'Preferred:', ru: 'Предпочтительно:', id: 'Disarankan:', zh: '建议：', es: 'Preferido:' },
  'compare.canonicalIdioms': { en: 'Canonical Idioms', ru: 'Канонические идиомы', id: 'Idiom Kanonis', zh: '规范惯用法', es: 'Modismos canónicos' },
  'compare.bestSuited': { en: 'Best Suited:', ru: 'Лучше всего для:', id: 'Paling Cocok:', zh: '最适合：', es: 'Ideal para:' },
  'compare.typeSystem': { en: 'Type System', ru: 'Система типов', id: 'Sistem Tipe', zh: '类型系统', es: 'Sistema de tipos' },
  'compare.memoryModel': { en: 'Memory Model', ru: 'Модель памяти', id: 'Model Memori', zh: '内存模型', es: 'Modelo de memoria' },
  'compare.executionDifficulty': { en: 'Execution & Difficulty', ru: 'Исполнение и сложность', id: 'Eksekusi & Kesulitan', zh: '执行与难度', es: 'Ejecución y dificultad' },
  'compare.errorModel': { en: 'Error Model', ru: 'Модель ошибок', id: 'Model Error', zh: '错误模型', es: 'Modelo de errores' },
  'compare.resultType': { en: 'Result<T, E>', ru: 'Result<T, E>', id: 'Result<T, E>', zh: 'Result<T, E>', es: 'Result<T, E>' },
  'compare.errorValues': { en: 'Error Values', ru: 'Значения ошибок', id: 'Nilai Error', zh: '错误值', es: 'Valores de error' },
  'compare.exceptions': { en: 'Exceptions', ru: 'Исключения', id: 'Pengecualian', zh: '异常', es: 'Excepciones' },
  'compare.static': { en: 'Static', ru: 'Статическая', id: 'Statis', zh: '静态', es: 'Estático' },
  'compare.strong': { en: 'Strong', ru: 'Сильная', id: 'Kuat', zh: '强', es: 'Fuerte' },
  'compare.compiled': { en: 'Compiled', ru: 'Компилируемый', id: 'Terkompilasi', zh: '编译型', es: 'Compilado' },
  'compare.intermediate': { en: 'Intermediate', ru: 'Средняя', id: 'Menengah', zh: '中等', es: 'Intermedio' },
  'compare.agentPrompt': { en: 'Compare {langs} error handling and semantics', ru: 'Сравните обработку ошибок и семантику {langs}', id: 'Bandingkan penanganan error dan semantik {langs}', zh: '比较 {langs} 的错误处理和语义', es: 'Compara el manejo de errores y la semántica de {langs}' },

  // Learn page
  'learn.title': { en: 'Webisaurus — Learn Programming Languages', ru: 'Webisaurus — Изучение языков программирования', id: 'Webisaurus — Belajar Bahasa Pemrograman', zh: 'Webisaurus — 学习编程语言', es: 'Webisaurus — Aprender lenguajes de programación' },
  'learn.iKnow': { en: 'I already know:', ru: 'Я уже знаю:', id: 'Saya sudah tahu:', zh: '我已掌握：', es: 'Ya sé:' },
  'learn.wantLearn': { en: 'I want to learn:', ru: 'Я хочу изучить:', id: 'Saya ingin belajar:', zh: '我想学习：', es: 'Quiero aprender:' },
  'learn.completed': { en: '📊 {completed}/{total} completed', ru: '📊 {completed}/{total} завершено', id: '📊 {completed}/{total} selesai', zh: '📊 已完成 {completed}/{total}', es: '📊 {completed}/{total} completado' },
  'learn.sharePath': { en: '🔗 Share Path', ru: '🔗 Поделиться путём', id: '🔗 Bagikan Jalur', zh: '🔗 分享路径', es: '🔗 Compartir ruta' },
  'learn.tabOverview': { en: 'Mental Model & Shifts', ru: 'Ментальная модель и сдвиги', id: 'Model Mental & Pergeseran', zh: '心智模型与转变', es: 'Modelo mental y cambios' },
  'learn.tabLessons': { en: 'Progressive Lessons', ru: 'Пошаговые уроки', id: 'Pelajaran Progresif', zh: '渐进式课程', es: 'Lecciones progresivas' },
  'learn.tabPractice': { en: 'Interactive Practice', ru: 'Интерактивная практика', id: 'Latihan Interaktif', zh: '互动练习', es: 'Práctica interactiva' },
  'learn.transferable': { en: '✓ Transferable Knowledge (What You Know)', ru: '✓ Переносимые знания (что вы знаете)', id: '✓ Pengetahuan yang Dapat Ditransfer (Yang Anda Tahu)', zh: '✓ 可迁移知识（你已掌握的）', es: '✓ Conocimiento transferible (lo que ya sabes)' },
  'learn.hurdles': { en: '⚠ New Conceptual Hurdles (What to Learn)', ru: '⚠ Новые концептуальные препятствия (что изучить)', id: '⚠ Hambatan Konseptual Baru (Yang Perlu Dipelajari)', zh: '⚠ 新概念障碍（需要学习的）', es: '⚠ Nuevos obstáculos conceptuales (qué aprender)' },
  'learn.selectLesson': { en: 'Select a lesson', ru: 'Выберите урок', id: 'Pilih pelajaran', zh: '选择课程', es: 'Selecciona una lección' },
  'learn.markUnderstood': { en: '✓ Mark Understood', ru: '✓ Отметить как понятое', id: '✓ Tandai Dipahami', zh: '✓ 标记为已理解', es: '✓ Marcar como entendido' },
  'learn.completedBtn': { en: '✓ Completed!', ru: '✓ Завершено!', id: '✓ Selesai!', zh: '✓ 已完成！', es: '✓ ¡Completado!' },
  'learn.next': { en: 'Next Lesson →', ru: 'Следующий урок →', id: 'Pelajaran Berikutnya →', zh: '下一课 →', es: 'Siguiente lección →' },
  'learn.challenge': { en: 'Hands-on Challenge', ru: 'Практическое задание', id: 'Tantangan Praktik', zh: '动手挑战', es: 'Desafío práctico' },
  'learn.checkSolution': { en: 'Check Solution', ru: 'Проверить решение', id: 'Periksa Solusi', zh: '检查解答', es: 'Comprobar solución' },
  'learn.hint': { en: '💡 Hint', ru: '💡 Подсказка', id: '💡 Petunjuk', zh: '💡 提示', es: '💡 Pista' },
  'learn.reveal': { en: '👁 Reveal Solution', ru: '👁 Показать решение', id: '👁 Tampilkan Solusi', zh: '👁 显示答案', es: '👁 Mostrar solución' },
  'learn.reset': { en: '↺ Reset', ru: '↺ Сбросить', id: '↺ Atur Ulang', zh: '↺ 重置', es: '↺ Restablecer' },
  'learn.noLessons': { en: 'No detailed lessons authored for this pair yet. Explore the comparator or ask the Agent!', ru: 'Пока нет подробных уроков для этой пары. Изучите компаратор или спросите агента!', id: 'Belum ada pelajaran terperinci untuk pasangan ini. Jelajahi pembanding atau tanya Agen!', zh: '此组合尚无详细课程。请浏览比较器或询问代理！', es: 'Aún no hay lecciones detalladas para este par. ¡Explora el comparador o pregunta al agente!' },
  'learn.customPair': { en: 'Custom Pair Comparison', ru: 'Сравнение произвольной пары', id: 'Perbandingan Pasangan Kustom', zh: '自定义组合比较', es: 'Comparación de par personalizado' },
  'learn.compareSyntax': { en: 'Compare {from} and {to} syntax side-by-side.', ru: 'Сравните синтаксис {from} и {to} бок о бок.', id: 'Bandingkan sintaks {from} dan {to} secara berdampingan.', zh: '并排比较 {from} 和 {to} 的语法。', es: 'Compara la sintaxis de {from} y {to} lado a lado.' },
  'learn.seeComparator': { en: '// See Multi-Language Comparator for full syntax', ru: '// Полный синтаксис см. в мультиязычном компараторе', id: '// Lihat Pembanding Multi-Bahasa untuk sintaks lengkap', zh: '// 查看多语言比较器以获取完整语法', es: '// Consulta el comparador multilingüe para la sintaxis completa' },
  'learn.useCompare': { en: 'Use the Compare tab to inspect all 24 concepts side by side.', ru: 'Используйте вкладку «Сравнить», чтобы просмотреть все 24 концепции бок о бок.', id: 'Gunakan tab Bandingkan untuk memeriksa semua 24 konsep secara berdampingan.', zh: '使用“比较”标签页并排查看全部 24 个概念。', es: 'Usa la pestaña Comparar para ver los 24 conceptos en paralelo.' },
  'learn.challengeTitle': { en: 'Challenge: {title}', ru: 'Задание: {title}', id: 'Tantangan: {title}', zh: '挑战：{title}', es: 'Desafío: {title}' },
  'learn.writeFunction': { en: 'Write a function in {lang} and test its syntax and idiomaticity.', ru: 'Напишите функцию на {lang} и проверьте её синтаксис и идиоматичность.', id: 'Tulis fungsi dalam {lang} dan uji sintaks serta keidiomatisannya.', zh: '用 {lang} 编写一个函数，并测试其语法和惯用性。', es: 'Escribe una función en {lang} y prueba su sintaxis e idiomaticidad.' },
  'learn.greatJob': { en: '✓ Great job! Your implementation matches the core idiomatic structure.', ru: '✓ Отлично! Ваша реализация соответствует основной идиоматической структуре.', id: '✓ Kerja bagus! Implementasi Anda sesuai dengan struktur idiomatis inti.', zh: '✓ 做得好！你的实现符合核心惯用结构。', es: '✓ ¡Buen trabajo! Tu implementación coincide con la estructura idiomática principal.' },
  'learn.notQuite': { en: 'Not quite there yet: make sure you resolved all TODOs and applied proper {lang} idioms. Check the hint if you need guidance!', ru: 'Пока не совсем: убедитесь, что все TODO решены и применены идиомы {lang}. Загляните в подсказку!', id: 'Belum tepat: pastikan semua TODO telah diselesaikan dan idiom {lang} diterapkan. Periksa petunjuk jika perlu!', zh: '还差一点：请确保已处理所有 TODO 并应用了恰当的 {lang} 惯用法。需要时可查看提示！', es: 'Todavía no: asegúrate de resolver todos los TODO y aplicar modismos propios de {lang}. ¡Consulta la pista si necesitas ayuda!' },
  'learn.canonicalRevealed': { en: 'Canonical Solution Revealed. Examine the structure and idioms.', ru: 'Каноническое решение показано. Изучите структуру и идиомы.', id: 'Solusi Kanonis Ditampilkan. Perhatikan struktur dan idiomnya.', zh: '已显示规范答案。请研究其结构和惯用法。', es: 'Solución canónica revelada. Examina la estructura y los modismos.' },
  'learn.confirmReveal': { en: 'Reveal the canonical solution in the editor?', ru: 'Показать каноническое решение в редакторе?', id: 'Tampilkan solusi kanonis di editor?', zh: '在编辑器中显示规范答案？', es: '¿Mostrar la solución canónica en el editor?' },
  'learn.practiceChallenge': { en: 'Practice Challenge', ru: 'Практическое задание', id: 'Tantangan Latihan', zh: '练习挑战', es: 'Desafío de práctica' },
  'learn.shareTitle': { en: 'Copy link to this learning curriculum', ru: 'Скопировать ссылку на этот учебный план', id: 'Salin tautan kurikulum belajar ini', zh: '复制此学习路线的链接', es: 'Copiar enlace de este plan de aprendizaje' },
  'learn.mindset': { en: '{lang} Mindset', ru: 'Мышление {lang}', id: 'Pola Pikir {lang}', zh: '{lang} 思维模式', es: 'Mentalidad {lang}' },
  'learn.progressLabel': { en: 'Learning progress', ru: 'Прогресс обучения', id: 'Progres belajar', zh: '学习进度', es: 'Progreso de aprendizaje' },

  // Translate page
  'translate.title': { en: 'Webisaurus — Code Translation & Migration Assistant', ru: 'Webisaurus — Перевод кода и помощник миграции', id: 'Webisaurus — Terjemahan Kode & Asisten Migrasi', zh: 'Webisaurus — 代码翻译与迁移助手', es: 'Webisaurus — Traducción de código y asistente de migración' },
  'translate.tabTranslate': { en: 'Code Translation Workbench', ru: 'Рабочая среда перевода кода', id: 'Meja Kerja Terjemahan Kode', zh: '代码翻译工作台', es: 'Banco de traducción de código' },
  'translate.tabMigration': { en: 'Project Migration Assistant', ru: 'Помощник миграции проекта', id: 'Asisten Migrasi Proyek', zh: '项目迁移助手', es: 'Asistente de migración de proyectos' },
  'translate.source': { en: 'Source:', ru: 'Источник:', id: 'Sumber:', zh: '源语言：', es: 'Origen:' },
  'translate.target': { en: 'Target:', ru: 'Цель:', id: 'Target:', zh: '目标语言：', es: 'Destino:' },
  'translate.template': { en: 'Template:', ru: 'Шаблон:', id: 'Templat:', zh: '模板：', es: 'Plantilla:' },
  'translate.run': { en: 'Translate Code', ru: 'Перевести код', id: 'Terjemahkan Kode', zh: '翻译代码', es: 'Traducir código' },
  'translate.sourceLabel': { en: 'Source Code ({lang})', ru: 'Исходный код ({lang})', id: 'Kode Sumber ({lang})', zh: '源代码（{lang}）', es: 'Código fuente ({lang})' },
  'translate.targetLabel': { en: 'Translated Code ({lang})', ru: 'Переведённый код ({lang})', id: 'Kode Terjemahan ({lang})', zh: '翻译后代码（{lang}）', es: 'Código traducido ({lang})' },
  'translate.analysisTitle': { en: 'Semantic & Idiomaticity Analysis', ru: 'Семантический и идиоматический анализ', id: 'Analisis Semantik & Keidiomatisan', zh: '语义与惯用性分析', es: 'Análisis semántico e idiomático' },
  'translate.badgeSyntax': { en: '✓ Syntax: Valid', ru: '✓ Синтаксис: корректно', id: '✓ Sintaks: Valid', zh: '✓ 语法：有效', es: '✓ Sintaxis: válida' },
  'translate.badgeSemantics': { en: '✓ Semantics: Equivalent', ru: '✓ Семантика: эквивалентно', id: '✓ Semantik: Setara', zh: '✓ 语义：等价', es: '✓ Semántica: equivalente' },
  'translate.badgeIdiomatic': { en: '✓ Idiomatic Design', ru: '✓ Идиоматический дизайн', id: '✓ Desain Idiomatis', zh: '✓ 惯用设计', es: '✓ Diseño idiomático' },
  'translate.loadingAnalysis': { en: 'Loading semantic analysis...', ru: 'Загрузка семантического анализа...', id: 'Memuat analisis semantik...', zh: '正在加载语义分析...', es: 'Cargando análisis semántico...' },
  'translate.underlying': { en: 'Underlying Model Difference:', ru: 'Различие внутренних моделей:', id: 'Perbedaan Model Dasar:', zh: '底层模型差异：', es: 'Diferencia de modelo subyacente:' },
  'translate.idiomaticity': { en: 'Idiomaticity Guarantee:', ru: 'Гарантия идиоматичности:', id: 'Jaminan Keidiomatisan:', zh: '惯用性保证：', es: 'Garantía de idiomaticidad:' },
  'translate.defaultDiff': { en: 'Translating between dynamic and static paradigms requires mapping execution lifetimes and error propagation.', ru: 'Перевод между динамической и статической парадигмами требует сопоставления времени жизни исполнения и распространения ошибок.', id: 'Menerjemahkan antara paradigma dinamis dan statis memerlukan pemetaan masa hidup eksekusi dan propagasi error.', zh: '在动态与静态范式之间转换，需要映射执行生命周期与错误传播。', es: 'Traducir entre paradigmas dinámicos y estáticos requiere mapear tiempos de vida de ejecución y propagación de errores.' },
  'translate.idiomaticityBody': { en: 'Output refactored to eliminate unidiomatic anti-patterns (e.g. avoided raw exception unwinding in Go/Rust; leveraged type-safe constructs).', ru: 'Выходные данные переработаны для устранения неидиоматичных антипаттернов (например, избегается раскрутка исключений в Go/Rust; используются типобезопасные конструкции).', id: 'Keluaran difaktorkan ulang untuk menghilangkan antipola tidak idiomatis (mis. menghindari unwinding pengecualian mentah di Go/Rust; memanfaatkan konstruksi yang aman tipe).', zh: '输出已重构以消除非惯用反模式（例如在 Go/Rust 中避免原始异常展开；利用类型安全构造）。', es: 'Salida refactorizada para eliminar antipatrones no idiomáticos (p. ej. se evitó el desenrollado de excepciones en Go/Rust; se usaron construcciones seguras de tipos).' },
  'translate.migrationTitle': { en: 'Project-Level Migration Planner', ru: 'Планировщик миграции уровня проекта', id: 'Perencana Migrasi Tingkat Proyek', zh: '项目级迁移规划器', es: 'Planificador de migración a nivel de proyecto' },
  'translate.migrationDesc': { en: 'Analyze source code or project characteristics to generate a phased, risk-minimized migration strategy.', ru: 'Проанализируйте исходный код или характеристики проекта, чтобы создать поэтапную стратегию миграции с минимизацией рисков.', id: 'Analisis kode sumber atau karakteristik proyek untuk menghasilkan strategi migrasi bertahap dengan risiko minimal.', zh: '分析源代码或项目特征，生成分阶段、风险最小化的迁移策略。', es: 'Analiza el código fuente o las características del proyecto para generar una estrategia de migración por fases con riesgos minimizados.' },
  'translate.migrationPlaceholder': { en: 'Paste source project code snippets or describe your stack (e.g. Python FastAPI with Pydantic, SQLAlchemy, and asyncio)...', ru: 'Вставьте фрагменты кода проекта или опишите стек (например, Python FastAPI с Pydantic, SQLAlchemy и asyncio)...', id: 'Tempel cuplikan kode proyek atau jelaskan stack Anda (mis. Python FastAPI dengan Pydantic, SQLAlchemy, dan asyncio)...', zh: '粘贴源项目代码片段或描述你的技术栈（例如使用 Pydantic、SQLAlchemy 和 asyncio 的 Python FastAPI）...', es: 'Pega fragmentos de código del proyecto o describe tu stack (p. ej. Python FastAPI con Pydantic, SQLAlchemy y asyncio)...' },
  'translate.analyzePlan': { en: 'Analyze & Plan Migration', ru: 'Проанализировать и спланировать миграцию', id: 'Analisis & Rencanakan Migrasi', zh: '分析并规划迁移', es: 'Analizar y planificar migración' },
  'translate.copyPlan': { en: '📋 Copy Plan', ru: '📋 Копировать план', id: '📋 Salin Rencana', zh: '📋 复制计划', es: '📋 Copiar plan' },
  'translate.detectedConcepts': { en: 'Detected Architecture Concepts', ru: 'Обнаруженные архитектурные концепции', id: 'Konsep Arsitektur Terdeteksi', zh: '检测到的架构概念', es: 'Conceptos de arquitectura detectados' },
  'translate.phasedStrategy': { en: 'Phased Migration Strategy', ru: 'Поэтапная стратегия миграции', id: 'Strategi Migrasi Bertahap', zh: '分阶段迁移策略', es: 'Estrategia de migración por fases' },
  'translate.copiedPlan': { en: '✓ Copied!', ru: '✓ Скопировано!', id: '✓ Disalin!', zh: '✓ 已复制！', es: '✓ ¡Copiado!' },
  'translate.template.error': { en: 'Error Handling & Try/Except', ru: 'Обработка ошибок и Try/Except', id: 'Penanganan Error & Try/Except', zh: '错误处理与 Try/Except', es: 'Manejo de errores y Try/Except' },
  'translate.template.http': { en: 'HTTP Request & JSON', ru: 'HTTP-запрос и JSON', id: 'Permintaan HTTP & JSON', zh: 'HTTP 请求与 JSON', es: 'Solicitud HTTP y JSON' },
  'translate.template.dict': { en: 'Dictionary / Map Iteration', ru: 'Итерация словаря / карты', id: 'Iterasi Kamus / Map', zh: '字典 / 映射迭代', es: 'Iteración de diccionario / mapa' },
  'translate.template.oop': { en: 'Class & Methods', ru: 'Класс и методы', id: 'Kelas & Metode', zh: '类与方法', es: 'Clase y métodos' },
  'translate.template.concurrency': { en: 'Async Concurrency', ru: 'Асинхронная конкурентность', id: 'Konkurensi Asinkron', zh: '异步并发', es: 'Concurrencia asíncrona' },

  // Agent page
  'agent.title': { en: 'Webisaurus — AI Language Intelligence Agent', ru: 'Webisaurus — ИИ-агент по языкам', id: 'Webisaurus — Agen Intelijen Bahasa AI', zh: 'Webisaurus — AI 语言智能代理', es: 'Webisaurus — Agente de inteligencia de lenguajes' },
  'agent.heading': { en: '✨ Webisaurus Intelligence Agent', ru: '✨ Интеллектуальный агент Webisaurus', id: '✨ Agen Intelijen Webisaurus', zh: '✨ Webisaurus 智能代理', es: '✨ Agente de inteligencia Webisaurus' },
  'agent.settings': { en: '⚙ Engine Settings', ru: '⚙ Настройки движка', id: '⚙ Pengaturan Mesin', zh: '⚙ 引擎设置', es: '⚙ Ajustes del motor' },
  'agent.welcomeTitle': { en: 'Welcome to Webisaurus Agent Mode.', ru: 'Добро пожаловать в режим агента Webisaurus.', id: 'Selamat datang di Mode Agen Webisaurus.', zh: '欢迎使用 Webisaurus 代理模式。', es: 'Bienvenido al modo agente de Webisaurus.' },
  'agent.welcomeBody': {
    en: "Ask questions about programming languages, compare concepts semantically, plan migrations, or translate code. Responses are grounded deterministically in Webisaurus' verified language database with authoritative citations.",
    ru: 'Задавайте вопросы о языках программирования, сравнивайте концепции семантически, планируйте миграции или переводите код. Ответы детерминированно основаны на проверенной базе языков Webisaurus с авторитетными ссылками.',
    id: 'Ajukan pertanyaan tentang bahasa pemrograman, bandingkan konsep secara semantik, rencanakan migrasi, atau terjemahkan kode. Jawaban didasarkan secara deterministik pada basis data bahasa Webisaurus yang terverifikasi dengan sitasi otoritatif.',
    zh: '询问有关编程语言的问题、按语义比较概念、规划迁移或翻译代码。回答以 Webisaurus 经验证的语言数据库为依据，并提供权威引用。',
    es: 'Haz preguntas sobre lenguajes de programación, compara conceptos semánticamente, planifica migraciones o traduce código. Las respuestas se basan de forma determinista en la base de datos verificada de Webisaurus con citas autorizadas.'
  },
  'agent.quickExamples': { en: 'Quick examples:', ru: 'Быстрые примеры:', id: 'Contoh cepat:', zh: '快速示例：', es: 'Ejemplos rápidos:' },
  'agent.inputPlaceholder': { en: 'Ask about programming languages, compare concepts, or type a slash command...', ru: 'Спросите о языках программирования, сравните концепции или введите команду...', id: 'Tanya tentang bahasa pemrograman, bandingkan konsep, atau ketik perintah...', zh: '询问编程语言、比较概念，或输入斜杠命令...', es: 'Pregunta sobre lenguajes, compara conceptos o escribe un comando...' },
  'agent.ask': { en: 'Ask Agent', ru: 'Спросить агента', id: 'Tanya Agen', zh: '询问代理', es: 'Preguntar al agente' },
  'agent.settingsTitle': { en: 'Agent Engine Settings', ru: 'Настройки движка агента', id: 'Pengaturan Mesin Agen', zh: '代理引擎设置', es: 'Ajustes del motor del agente' },
  'agent.settingsDesc': {
    en: 'Webisaurus Agent is 100% zero-backend and runs offline using deterministic tool reasoning. You may optionally connect your own LLM provider for conversational synthesis.',
    ru: 'Агент Webisaurus на 100% работает без сервера и офлайн на основе детерминированных инструментов. Вы можете подключить собственного LLM-провайдера для диалогового синтеза.',
    id: 'Agen Webisaurus 100% tanpa backend dan berjalan offline menggunakan penalaran alat deterministik. Anda dapat menghubungkan penyedia LLM sendiri untuk sintesis percakapan.',
    zh: 'Webisaurus 代理 100% 无后端，使用确定性工具推理离线运行。你还可以连接自己的 LLM 提供方进行对话合成。',
    es: 'El agente Webisaurus es 100% sin backend y funciona sin conexión mediante razonamiento determinista. Opcionalmente puedes conectar tu propio proveedor de LLM para síntesis conversacional.'
  },
  'agent.provider': { en: 'Reasoning Provider:', ru: 'Провайдер рассуждений:', id: 'Penyedia Penalaran:', zh: '推理提供方：', es: 'Proveedor de razonamiento:' },
  'agent.deterministic': { en: 'Deterministic Grounded Engine (Offline / Zero-Backend)', ru: 'Детерминированный движок (офлайн / без сервера)', id: 'Mesin Grounded Deterministik (Offline / Tanpa Backend)', zh: '确定性基于引擎（离线 / 无后端）', es: 'Motor determinista fundamentado (sin conexión / sin backend)' },
  'agent.apiKey': { en: 'API Key:', ru: 'API-ключ:', id: 'Kunci API:', zh: 'API 密钥：', es: 'Clave API:' },
  'agent.ollamaEndpoint': { en: 'Ollama Endpoint:', ru: 'Эндпоинт Ollama:', id: 'Endpoint Ollama:', zh: 'Ollama 端点：', es: 'Endpoint de Ollama:' },
  'agent.cancel': { en: 'Cancel', ru: 'Отмена', id: 'Batal', zh: '取消', es: 'Cancelar' },
  'agent.save': { en: 'Save Settings', ru: 'Сохранить настройки', id: 'Simpan Pengaturan', zh: '保存设置', es: 'Guardar ajustes' },
  'agent.planning': { en: 'Planning knowledge retrieval...', ru: 'Планирование извлечения знаний...', id: 'Merencanakan pengambilan pengetahuan...', zh: '正在规划知识检索...', es: 'Planificando recuperación de conocimiento...' },
  'agent.retrieving': { en: 'Retrieving verified Webisaurus language facts...', ru: 'Извлечение проверенных фактов о языках Webisaurus...', id: 'Mengambil fakta bahasa Webisaurus yang terverifikasi...', zh: '正在检索经验证的 Webisaurus 语言事实...', es: 'Recuperando hechos verificados de lenguajes de Webisaurus...' },
  'agent.executing': { en: 'Executing: {tool}', ru: 'Выполнение: {tool}', id: 'Menjalankan: {tool}', zh: '正在执行：{tool}', es: 'Ejecutando: {tool}' },
  'agent.groundedVia': { en: 'Grounded via Webisaurus Tools ({tools})', ru: 'Обосновано через инструменты Webisaurus ({tools})', id: 'Didukung melalui Alat Webisaurus ({tools})', zh: '通过 Webisaurus 工具提供依据（{tools}）', es: 'Fundamentado mediante herramientas Webisaurus ({tools})' },
  'agent.executionError': { en: 'Execution error', ru: 'Ошибка выполнения', id: 'Kesalahan eksekusi', zh: '执行错误', es: 'Error de ejecución' },
  'agent.errorProcessing': { en: 'Error processing query: {message}', ru: 'Ошибка обработки запроса: {message}', id: 'Kesalahan memproses kueri: {message}', zh: '处理查询时出错：{message}', es: 'Error al procesar la consulta: {message}' },
  'agent.noResult': { en: 'No result', ru: 'Нет результата', id: 'Tidak ada hasil', zh: '无结果', es: 'Sin resultado' },
  'agent.deterministicBadge': { en: 'Deterministic Grounded Mode (Offline)', ru: 'Детерминированный режим (офлайн)', id: 'Mode Grounded Deterministik (Offline)', zh: '确定性基于模式（离线）', es: 'Modo determinista fundamentado (sin conexión)' },
  'agent.ollamaBadge': { en: 'Local Ollama Grounded Mode', ru: 'Локальный режим Ollama', id: 'Mode Grounded Ollama Lokal', zh: '本地 Ollama 基于模式', es: 'Modo fundamentado Ollama local' },
  'agent.byokBadge': { en: '{provider} BYOK Mode', ru: 'Режим {provider} BYOK', id: 'Mode {provider} BYOK', zh: '{provider} BYOK 模式', es: 'Modo {provider} BYOK' },
  'agent.groundedMode': { en: 'Deterministic Grounded Mode', ru: 'Детерминированный режим с обоснованием', id: 'Mode Grounded Deterministik', zh: '确定性基于模式', es: 'Modo determinista fundamentado' },

  // Legal pages (headings / framing only)
  'footer.tagline': {
    en: 'Webisaurus — Polyglot Syntax Reference',
    ru: 'Webisaurus — справочник по синтаксису языков',
    id: 'Webisaurus — Referensi Sintaks Poliglot',
    zh: 'Webisaurus — 多语言语法参考',
    es: 'Webisaurus — Referencia de sintaxis políglota'
  },
  'footer.edu': {
    en: 'This project is under {link} for educational purposes.',
    ru: 'Проект принадлежит {link} и предназначен для образовательных целей.',
    id: 'Proyek ini berada di bawah {link} untuk tujuan pendidikan.',
    zh: '本项目隶属于 {link}，用于教育目的。',
    es: 'Este proyecto pertenece a {link} con fines educativos.'
  },
  'footer.eduPrefix': {
    en: 'This project is under',
    ru: 'Проект принадлежит',
    id: 'Proyek ini berada di bawah',
    zh: '本项目隶属于',
    es: 'Este proyecto pertenece a'
  },
  'footer.eduSuffix': {
    en: 'for educational purposes.',
    ru: 'и предназначен для образовательных целей.',
    id: 'untuk tujuan pendidikan.',
    zh: '，用于教育目的。',
    es: 'con fines educativos.'
  },
  'footer.privacy': { en: 'Privacy Policy', ru: 'Политика конфиденциальности', id: 'Kebijakan Privasi', zh: '隐私政策', es: 'Política de privacidad' },
  'footer.terms': { en: 'Terms of Service', ru: 'Условия использования', id: 'Ketentuan Layanan', zh: '服务条款', es: 'Términos de servicio' },
  'privacy.title': { en: 'Privacy Policy — Webisaurus', ru: 'Политика конфиденциальности — Webisaurus', id: 'Kebijakan Privasi — Webisaurus', zh: '隐私政策 — Webisaurus', es: 'Política de privacidad — Webisaurus' },
  'terms.title': { en: 'Terms of Service — Webisaurus', ru: 'Условия использования — Webisaurus', id: 'Ketentuan Layanan — Webisaurus', zh: '服务条款 — Webisaurus', es: 'Términos de servicio — Webisaurus' },
  'legal.privacyKicker': { en: 'LOCAL PRIVACY & DATA SOVEREIGNTY', ru: 'ЛОКАЛЬНАЯ ПРИВАТНОСТЬ И СУВЕРЕНИТЕТ ДАННЫХ', id: 'PRIVASI LOKAL & KEDAULATAN DATA', zh: '本地隐私与数据主权', es: 'PRIVACIDAD LOCAL Y SOBERANÍA DE DATOS' },
  'legal.privacyHeading': { en: 'Privacy Policy', ru: 'Политика конфиденциальности', id: 'Kebijakan Privasi', zh: '隐私政策', es: 'Política de privacidad' },
  'legal.privacyIntro': { en: 'Webisaurus is a free, open-access polyglot syntax reference and language comparison tool.', ru: 'Webisaurus — бесплатный общедоступный справочник по синтаксису языков и инструмент сравнения.', id: 'Webisaurus adalah referensi sintaks poliglot dan alat perbandingan bahasa yang gratis dan terbuka.', zh: 'Webisaurus 是一个免费、开放访问的多语言语法参考和语言比较工具。', es: 'Webisaurus es una referencia de sintaxis políglota y herramienta de comparación de lenguajes gratuita y de acceso abierto.' },
  'legal.privacySelfHostedTitle': { en: '🔒 100% Fully Self-Hosted Platform:', ru: '🔒 100% самостоятельно размещённая платформа:', id: '🔒 Platform 100% Dihosting Sendiri:', zh: '🔒 100% 完全自托管平台：', es: '🔒 Plataforma 100% autoalojada:' },
  'legal.privacySelfHostedBody': {
    en: 'This application is fully self-hosted on private infrastructure. Your data does not go anywhere: no query searches, code comparisons, or personal data are collected, sold, or transmitted to external third-party data brokers.',
    ru: 'Это приложение полностью размещено на частной инфраструктуре. Ваши данные никуда не передаются: поисковые запросы, сравнения кода и личные данные не собираются, не продаются и не передаются сторонним брокерам данных.',
    id: 'Aplikasi ini sepenuhnya dihosting sendiri pada infrastruktur privat. Data Anda tidak ke mana-mana: tidak ada kueri pencarian, perbandingan kode, atau data pribadi yang dikumpulkan, dijual, atau dikirim ke broker data pihak ketiga.',
    zh: '本应用完全自托管于私有基础设施。你的数据不会流向任何地方：不会收集、出售或向外部第三方数据经纪商传输搜索查询、代码比较或个人数据。',
    es: 'Esta aplicación está totalmente autoalojada en infraestructura privada. Tus datos no van a ninguna parte: no se recopilan, venden ni transmiten búsquedas, comparaciones de código ni datos personales a corredores de datos externos.'
  },
  'legal.effective': { en: 'Effective Date: November 1, 2026 • Version 1.1', ru: 'Дата вступления в силу: 1 ноября 2026 г. • Версия 1.1', id: 'Tanggal Efektif: 1 November 2026 • Versi 1.1', zh: '生效日期：2026 年 11 月 1 日 • 版本 1.1', es: 'Fecha de vigencia: 1 de noviembre de 2026 • Versión 1.1' },
  'legal.termsKicker': { en: 'TERMS & USAGE GUIDELINES', ru: 'УСЛОВИЯ И ПРАВИЛА ИСПОЛЬЗОВАНИЯ', id: 'KETENTUAN & PANDUAN PENGGUNAAN', zh: '条款与使用指南', es: 'TÉRMINOS Y PAUTAS DE USO' },
  'legal.termsHeading': { en: 'Terms of Service', ru: 'Условия использования', id: 'Ketentuan Layanan', zh: '服务条款', es: 'Términos de servicio' },
  'legal.termsIntro': { en: 'The conditions governing your access and use of the Webisaurus polyglot syntax reference.', ru: 'Условия, регулирующие ваш доступ и использование справочника синтаксиса Webisaurus.', id: 'Ketentuan yang mengatur akses dan penggunaan referensi sintaks poliglot Webisaurus.', zh: '管辖你访问和使用 Webisaurus 多语言语法参考的条款。', es: 'Las condiciones que rigen tu acceso y uso de la referencia de sintaxis políglota Webisaurus.' },
  'legal.termsSelfHostedTitle': { en: '⚖️ Self-Hosted Educational Resource:', ru: '⚖️ Самостоятельно размещённый образовательный ресурс:', id: '⚖️ Sumber Daya Pendidikan yang Dihosting Sendiri:', zh: '⚖️ 自托管教育资源：', es: '⚖️ Recurso educativo autoalojado:' },
  'legal.termsSelfHostedBody': {
    en: 'Webisaurus is provided on a self-hosted infrastructure as an open educational utility. Use of this reference implies agreement to the simple terms below.',
    ru: 'Webisaurus предоставляется на собственной инфраструктуре как открытый образовательный инструмент. Использование этого справочника означает согласие с простыми условиями ниже.',
    id: 'Webisaurus disediakan pada infrastruktur yang dihosting sendiri sebagai utilitas pendidikan terbuka. Penggunaan referensi ini berarti menyetujui ketentuan sederhana di bawah ini.',
    zh: 'Webisaurus 作为开放教育工具在自托管基础设施上提供。使用本参考即表示你同意以下简单条款。',
    es: 'Webisaurus se ofrece en infraestructura autoalojada como utilidad educativa abierta. El uso de esta referencia implica la aceptación de los términos simples a continuación.'
  }
};

// Concept and category translations (data-driven content).
const CATEGORY_NAMES = {
  'Systems': { en: 'Systems', ru: 'Системные', id: 'Sistem', zh: '系统', es: 'Sistemas' },
  'Web & Scripting': { en: 'Web & Scripting', ru: 'Веб и скрипты', id: 'Web & Skrip', zh: 'Web 与脚本', es: 'Web y scripting' },
  'Enterprise': { en: 'Enterprise', ru: 'Корпоративные', id: 'Perusahaan', zh: '企业级', es: 'Empresariales' },
  'Functional': { en: 'Functional', ru: 'Функциональные', id: 'Fungsional', zh: '函数式', es: 'Funcionales' },
  'Data Science': { en: 'Data Science', ru: 'Наука о данных', id: 'Ilmu Data', zh: '数据科学', es: 'Ciencia de datos' },
  'Mobile': { en: 'Mobile', ru: 'Мобильные', id: 'Seluler', zh: '移动端', es: 'Móviles' },
  'Database': { en: 'Database', ru: 'Базы данных', id: 'Basis Data', zh: '数据库', es: 'Bases de datos' },
  'HDL': { en: 'HDL', ru: 'HDL', id: 'HDL', zh: '硬件描述语言', es: 'HDL' },
  'Historical': { en: 'Historical', ru: 'Исторические', id: 'Historis', zh: '历史语言', es: 'Históricos' },
  'Other': { en: 'Other', ru: 'Другое', id: 'Lainnya', zh: '其他', es: 'Otros' },

  // concepts.json category labels
  'Syntax & Fundamentals': { en: 'Syntax & Fundamentals', ru: 'Синтаксис и основы', id: 'Sintaks & Dasar', zh: '语法与基础', es: 'Sintaxis y fundamentos' },
  'Strings & Text': { en: 'Strings & Text', ru: 'Строки и текст', id: 'String & Teks', zh: '字符串与文本', es: 'Cadenas y texto' },
  'Control Flow & Branching': { en: 'Control Flow & Branching', ru: 'Поток управления и ветвление', id: 'Alur Kontrol & Percabangan', zh: '控制流与分支', es: 'Flujo de control y ramificación' },
  'Loops & Iteration': { en: 'Loops & Iteration', ru: 'Циклы и итерация', id: 'Perulangan & Iterasi', zh: '循环与迭代', es: 'Bucles e iteración' },
  'Functions & OOP': { en: 'Functions & OOP', ru: 'Функции и ООП', id: 'Fungsi & OOP', zh: '函数与面向对象', es: 'Funciones y POO' },
  'Data Structures & Collections': { en: 'Data Structures & Collections', ru: 'Структуры данных и коллекции', id: 'Struktur Data & Koleksi', zh: '数据结构与集合', es: 'Estructuras de datos y colecciones' },
  'Error Handling': { en: 'Error Handling', ru: 'Обработка ошибок', id: 'Penanganan Error', zh: '错误处理', es: 'Manejo de errores' }
};

const CONCEPT_NAMES = {
  variables: { en: 'Variables & Constants', ru: 'Переменные и константы', id: 'Variabel & Konstanta', zh: '变量与常量', es: 'Variables y constantes' },
  comments: { en: 'Comments & Documentation', ru: 'Комментарии и документация', id: 'Komentar & Dokumentasi', zh: '注释与文档', es: 'Comentarios y documentación' },
  data_types: { en: 'Data Types', ru: 'Типы данных', id: 'Tipe Data', zh: '数据类型', es: 'Tipos de datos' },
  numbers: { en: 'Numbers & Numerics', ru: 'Числа и числовые типы', id: 'Angka & Numerik', zh: '数字与数值', es: 'Números y numéricos' },
  booleans: { en: 'Booleans & Truthiness', ru: 'Логические значения и истинность', id: 'Boolean & Kebenaran', zh: '布尔值与真值', es: 'Booleanos y veracidad' },
  type_casting: { en: 'Type Casting & Conversion', ru: 'Приведение и преобразование типов', id: 'Casting & Konversi Tipe', zh: '类型转换', es: 'Conversión de tipos' },
  operators: { en: 'Operators', ru: 'Операторы', id: 'Operator', zh: '运算符', es: 'Operadores' },
  strings: { en: 'Strings & Characters', ru: 'Строки и символы', id: 'String & Karakter', zh: '字符串与字符', es: 'Cadenas y caracteres' },
  string_formatting: { en: 'String Formatting', ru: 'Форматирование строк', id: 'Pemformatan String', zh: '字符串格式化', es: 'Formato de cadenas' },
  conditionals: { en: 'If / Else Conditionals', ru: 'Условия if / else', id: 'Kondisi If / Else', zh: 'If / Else 条件语句', es: 'Condicionales If / Else' },
  pattern_matching: { en: 'Pattern Matching & Match', ru: 'Сопоставление с образцом', id: 'Pencocokan Pola & Match', zh: '模式匹配', es: 'Coincidencia de patrones' },
  for_loop: { en: 'For Loop', ru: 'Цикл for', id: 'Perulangan For', zh: 'For 循环', es: 'Bucle For' },
  while_loop: { en: 'While Loop', ru: 'Цикл while', id: 'Perulangan While', zh: 'While 循环', es: 'Bucle While' },
  range: { en: 'Ranges & Slicing', ru: 'Диапазоны и срезы', id: 'Rentang & Slicing', zh: '范围与切片', es: 'Rangos y rebanadas' },
  iterators: { en: 'Iterators & Generators', ru: 'Итераторы и генераторы', id: 'Iterator & Generator', zh: '迭代器与生成器', es: 'Iteradores y generadores' },
  functions: { en: 'Functions & Closures', ru: 'Функции и замыкания', id: 'Fungsi & Closure', zh: '函数与闭包', es: 'Funciones y clausuras' },
  oop_classes: { en: 'Classes & OOP', ru: 'Классы и ООП', id: 'Kelas & OOP', zh: '类与面向对象', es: 'Clases y POO' },
  modules_import: { en: 'Modules & Imports', ru: 'Модули и импорт', id: 'Modul & Impor', zh: '模块与导入', es: 'Módulos e importaciones' },
  arrays: { en: 'Arrays', ru: 'Массивы', id: 'Array', zh: '数组', es: 'Arreglos' },
  lists: { en: 'Lists & Dynamic Arrays', ru: 'Списки и динамические массивы', id: 'Daftar & Array Dinamis', zh: '列表与动态数组', es: 'Listas y arreglos dinámicos' },
  tuples: { en: 'Tuples & Records', ru: 'Кортежи и записи', id: 'Tuple & Record', zh: '元组与记录', es: 'Tuplas y registros' },
  sets: { en: 'Sets & Unique Collections', ru: 'Множества и уникальные коллекции', id: 'Set & Koleksi Unik', zh: '集合与唯一集合', es: 'Conjuntos y colecciones únicas' },
  maps: { en: 'Dictionaries & Maps', ru: 'Словари и ассоциативные массивы', id: 'Kamus & Map', zh: '字典与映射', es: 'Diccionarios y mapas' },
  error_handling: { en: 'Try / Except & Error Handling', ru: 'Try / Except и обработка ошибок', id: 'Try / Except & Penanganan Error', zh: 'Try / Except 与错误处理', es: 'Try / Except y manejo de errores' }
};

// Exported for tooling/tests that verify locale completeness.
export const TRANSLATIONS = DICT;

let currentLocale = 'en';
let initialized = false;

function normalizeLocale(candidate) {
  if (!candidate) return null;
  const lower = String(candidate).toLowerCase();
  if (lower.startsWith('ru')) return 'ru';
  if (lower.startsWith('id') || lower.startsWith('in')) return 'id';
  if (lower.startsWith('zh') || lower.startsWith('cmn') || lower.startsWith('yue')) return 'zh';
  if (lower.startsWith('es')) return 'es';
  if (lower.startsWith('en')) return 'en';
  return null;
}

function readLocaleFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return normalizeLocale(params.get('locale'));
  } catch (e) {
    return null;
  }
}

function syncLocaleToUrl(locale) {
  try {
    const url = new URL(window.location.href);
    if (locale === 'en') {
      url.searchParams.delete('locale');
    } else {
      url.searchParams.set('locale', locale);
    }
    window.history.replaceState(null, '', url.toString());
  } catch (e) {}
}

function detectLocale() {
  // Explicit ?locale= wins so each language has a stable, crawlable URL.
  const fromUrl = readLocaleFromUrl();
  if (fromUrl) return fromUrl;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const normalized = normalizeLocale(saved);
    if (normalized) return normalized;
  } catch (e) {}

  const languages = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || 'en'];

  for (const lang of languages) {
    const normalized = normalizeLocale(lang);
    if (normalized) return normalized;
  }
  return 'en';
}

export function getLocale() {
  return currentLocale;
}

export function setLocale(locale, { persist = true, reload = false } = {}) {
  const normalized = normalizeLocale(locale) || 'en';
  currentLocale = normalized;

  if (persist) {
    try { localStorage.setItem(STORAGE_KEY, normalized); } catch (e) {}
  }

  // Keep the address bar shareable/indexable with the active language.
  syncLocaleToUrl(normalized);

  const htmlLang = LOCALE_META[normalized]?.htmlLang || normalized;
  document.documentElement.setAttribute('lang', htmlLang);
  document.documentElement.setAttribute('dir', 'ltr');

  applyTranslations();
  updateSeoLocale(normalized);

  if (reload) {
    window.location.reload();
    return;
  }

  window.dispatchEvent(new CustomEvent('webisaurus:locale-changed', {
    detail: { locale: normalized }
  }));
}

export function t(key, params = {}) {
  const entry = DICT[key];
  let value = entry ? (entry[currentLocale] || entry.en) : key;
  return String(value).replace(/\{(\w+)\}/g, (match, name) => {
    return Object.prototype.hasOwnProperty.call(params, name) ? params[name] : match;
  });
}

export function translateCategory(name) {
  const entry = CATEGORY_NAMES[name];
  return entry ? (entry[currentLocale] || entry.en) : name;
}

export function translateConceptName(conceptId, fallback = '') {
  const entry = CONCEPT_NAMES[conceptId];
  return entry ? (entry[currentLocale] || entry.en) : (fallback || conceptId);
}

function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(key);
    if (el.tagName === 'TITLE') {
      el.textContent = value;
    } else if (el.hasAttribute('data-i18n-html')) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });

  root.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });

  root.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
  });

  root.querySelectorAll('[data-i18n-content]').forEach((el) => {
    el.setAttribute('content', t(el.getAttribute('data-i18n-content')));
  });
}

const OG_LOCALES = { en: 'en_US', ru: 'ru_RU', id: 'id_ID', zh: 'zh_CN', es: 'es_ES' };

// Keep canonical + Open Graph locale in sync with the active interface language.
function updateSeoLocale(locale) {
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) return;
  try {
    const url = new URL(canonical.getAttribute('href'));
    if (locale === 'en') {
      url.searchParams.delete('locale');
    } else {
      url.searchParams.set('locale', locale);
    }
    canonical.setAttribute('href', url.toString());

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', url.toString());
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', OG_LOCALES[locale] || 'en_US');

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (ogTitle) ogTitle.setAttribute('content', document.title);
    if (twTitle) twTitle.setAttribute('content', document.title);
  } catch (e) {}
}

function injectLocaleSwitcher() {
  const actions = document.querySelector('.navbar-actions');
  if (!actions || actions.querySelector('.locale-switcher')) return;

  const wrapper = document.createElement('label');
  wrapper.className = 'locale-switcher';
  wrapper.setAttribute('title', t('common.uiLanguage'));

  const globe = document.createElement('span');
  globe.className = 'locale-globe';
  globe.setAttribute('aria-hidden', 'true');
  globe.textContent = '🌐';

  const select = document.createElement('select');
  select.id = 'locale-select';
  select.className = 'locale-select';
  select.setAttribute('aria-label', t('common.uiLanguage'));

  SUPPORTED_LOCALES.forEach((code) => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = LOCALE_META[code].native;
    select.appendChild(option);
  });

  select.value = currentLocale;
  select.addEventListener('change', () => {
    setLocale(select.value, { persist: true, reload: true });
  });

  wrapper.appendChild(globe);
  wrapper.appendChild(select);

  // Place the switcher before the theme toggle when available.
  const themeToggle = actions.querySelector('#theme-toggle');
  if (themeToggle) {
    actions.insertBefore(wrapper, themeToggle);
  } else {
    actions.appendChild(wrapper);
  }
}

export function initI18n() {
  currentLocale = detectLocale();
  const htmlLang = LOCALE_META[currentLocale]?.htmlLang || currentLocale;
  document.documentElement.setAttribute('lang', htmlLang);
  document.documentElement.setAttribute('dir', 'ltr');

  applyTranslations();
  updateSeoLocale(currentLocale);
  injectLocaleSwitcher();

  if (!initialized) {
    initialized = true;
    // Keep the switcher/title in sync if another module changes the locale.
    window.addEventListener('webisaurus:locale-changed', () => {
      const select = document.querySelector('#locale-select');
      if (select) select.value = currentLocale;
      applyTranslations();
    });
  }

  return currentLocale;
}

// Expose for debugging and for non-module pages that load the i18n bundle directly.
if (typeof window !== 'undefined') {
  window.WebisaurusI18n = { t, setLocale, getLocale, initI18n, translateCategory, translateConceptName };
}
