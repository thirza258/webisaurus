const fs = require('fs');
const path = require('path');

const registry = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/registry.json'), 'utf8'));

// Detailed hand-crafted profiles for Tier 1 and prominent Tier 2 languages
const specificProfiles = {
  rust: {
    versions: ["2021", "2024", "1.77+"],
    difficulty: "Advanced",
    execution: "Compiled (Native via LLVM)",
    official_docs: "https://doc.rust-lang.org/book/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "Affine type system, algebraic data types (enum), trait-based polymorphism, zero-cost abstractions."
    },
    memory_model: {
      gc: false,
      ownership: true,
      borrowing: true,
      manual: false,
      details: "Compile-time ownership and borrow checker; no garbage collector or runtime overhead."
    },
    concurrency_model: [
      "Fearless Concurrency",
      "OS Threads",
      "Async/Await (Tokio/async-std)",
      "Channels (mpsc/crossbeam)",
      "Send/Sync compile-time safety"
    ],
    error_model: {
      exceptions: false,
      result_type: true,
      error_values: false,
      panic_recover: true,
      details: "Recoverable errors use Result<T, E> and Option<T> with '?' operator; unrecoverable bugs cause panics."
    },
    best_suited_for: [
      "Systems programming",
      "High-throughput network infrastructure",
      "Embedded & WebAssembly",
      "Performance-critical game/crypto engines"
    ]
  },
  go: {
    versions: ["1.21", "1.22+", "1.23"],
    difficulty: "Beginner-Intermediate",
    execution: "Compiled (Native)",
    official_docs: "https://go.dev/doc/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "Structural typing via implicit interfaces, type parameters (generics), short variable declaration (':=')."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "Concurrent tricolor mark-sweep garbage collector, low latency (<1ms pause), stack-to-heap escape analysis."
    },
    concurrency_model: [
      "Goroutines (M:N user-space threads)",
      "Channels (CSP model)",
      "sync.WaitGroup & Mutex",
      "select statement"
    ],
    error_model: {
      exceptions: false,
      result_type: false,
      error_values: true,
      panic_recover: true,
      details: "Errors are ordinary values implementing 'error' interface, explicitly returned as '(val, err)'."
    },
    best_suited_for: [
      "Cloud-native microservices",
      "Distributed systems (Kubernetes, Docker)",
      "Network proxies & high-concurrency APIs",
      "DevOps and CLI tooling"
    ]
  },
  python: {
    versions: ["3.10", "3.11", "3.12+", "3.13"],
    difficulty: "Beginner",
    execution: "Interpreted (CPython Bytecode / JIT in 3.13+)",
    official_docs: "https://docs.python.org/3/",
    type_system: {
      typing: "Dynamic",
      strength: "Strong",
      inference: false,
      details: "Duck typing, optional gradual type hints (PEP 484), runtime type introspection."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "Reference counting combined with a cyclic garbage collector. Global Interpreter Lock (GIL)."
    },
    concurrency_model: [
      "asyncio (Event Loop)",
      "multiprocessing",
      "threading (GIL-bound in CPython)",
      "concurrent.futures"
    ],
    error_model: {
      exceptions: true,
      result_type: false,
      error_values: false,
      panic_recover: false,
      details: "Exception handling via try / except / else / finally blocks with stack trace unwinding."
    },
    best_suited_for: [
      "Data science, AI & Machine Learning",
      "Rapid prototyping & automation scripting",
      "Web backends (FastAPI, Django)",
      "Scientific computing"
    ]
  },
  typescript: {
    versions: ["5.0", "5.3", "5.4+", "5.5"],
    difficulty: "Intermediate",
    execution: "Transpiled to JavaScript (V8 / JavaScriptCore / SpiderMonkey)",
    official_docs: "https://www.typescriptlang.org/docs/",
    type_system: {
      typing: "Static (Compile-time)",
      strength: "Structural",
      inference: true,
      details: "Rich structural typing, union/intersection types, mapped types, template literal types, erased at runtime."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "Managed by host JavaScript engine (V8 generational GC, scavenge/mark-sweep-compact)."
    },
    concurrency_model: [
      "Single-threaded Event Loop",
      "Promises & Async/Await",
      "Web Workers / Node.js worker_threads"
    ],
    error_model: {
      exceptions: true,
      result_type: false,
      error_values: false,
      panic_recover: false,
      details: "try / catch / finally; popular idioms use Result/Either union types ({ ok: true, data } | { ok: false, error })."
    },
    best_suited_for: [
      "Modern full-stack web applications",
      "Large-scale enterprise frontend codebases",
      "Node.js/Deno/Bun backend microservices",
      "Cross-platform desktop & mobile (Electron/React Native)"
    ]
  },
  javascript: {
    versions: ["ES2022", "ES2023", "ES2024"],
    difficulty: "Beginner-Intermediate",
    execution: "JIT Compiled (V8, JavaScriptCore)",
    official_docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    type_system: {
      typing: "Dynamic",
      strength: "Weak (Coercive)",
      inference: false,
      details: "Dynamic typing with implicit type coercion, prototype-based object inheritance."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "Automated generational garbage collection (mark-and-sweep)."
    },
    concurrency_model: [
      "Single-threaded Event Loop",
      "Microtasks & Macrotasks",
      "Promises & Async/Await",
      "Web Workers"
    ],
    error_model: {
      exceptions: true,
      result_type: false,
      error_values: false,
      panic_recover: false,
      details: "try / catch / finally statements with Error objects."
    },
    best_suited_for: [
      "Browser client applications",
      "Serverless functions & edge computing",
      "Node.js API servers",
      "Interactive UI components"
    ]
  },
  cpp: {
    versions: ["C++17", "C++20", "C++23"],
    difficulty: "Advanced",
    execution: "Compiled (Native)",
    official_docs: "https://en.cppreference.com/w/cpp",
    type_system: {
      typing: "Static",
      strength: "Strong (with cast escapes)",
      inference: true,
      details: "Template metaprogramming, concepts (C++20), RAII, static type checking, auto keyword."
    },
    memory_model: {
      gc: false,
      ownership: true,
      borrowing: false,
      manual: true,
      details: "Deterministic RAII (Resource Acquisition Is Initialization), smart pointers (unique_ptr, shared_ptr), optional manual malloc/free."
    },
    concurrency_model: [
      "std::thread",
      "std::async & std::future",
      "Atomics & memory barriers",
      "C++20 Coroutines"
    ],
    error_model: {
      exceptions: true,
      result_type: true,
      error_values: true,
      panic_recover: false,
      details: "try / catch exceptions, std::expected (C++23), std::optional, error codes."
    },
    best_suited_for: [
      "AAA Game engines (Unreal Engine)",
      "High-frequency trading systems",
      "Operating systems & compilers",
      "Computer vision & graphics (DirectX/Vulkan)"
    ]
  },
  java: {
    versions: ["17 LTS", "21 LTS", "22+"],
    difficulty: "Intermediate",
    execution: "Compiled to JVM Bytecode (HotSpot JIT)",
    official_docs: "https://docs.oracle.com/en/java/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "Nominal typing, class-based OOP, generics with type erasure, pattern matching (Java 21), records."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "Generational JVM Garbage Collectors (G1, ZGC, Shenandoah) with sub-millisecond pauses."
    },
    concurrency_model: [
      "Virtual Threads (Project Loom)",
      "OS Threads (Thread pool / ExecutorService)",
      "synchronized keyword & java.util.concurrent",
      "Structured Concurrency"
    ],
    error_model: {
      exceptions: true,
      result_type: false,
      error_values: false,
      panic_recover: false,
      details: "Checked and unchecked exceptions with try / catch / finally / try-with-resources."
    },
    best_suited_for: [
      "Enterprise backend systems (Spring Boot)",
      "Big data pipelines (Apache Kafka, Spark)",
      "Android application legacy cores",
      "Fintech core transaction platforms"
    ]
  },
  c: {
    versions: ["C99", "C11", "C23"],
    difficulty: "Intermediate-Advanced",
    execution: "Compiled (Native)",
    official_docs: "https://en.cppreference.com/w/c",
    type_system: {
      typing: "Static",
      strength: "Weak",
      inference: false,
      details: "Procedural static typing with raw pointer arithmetic and void* casting."
    },
    memory_model: {
      gc: false,
      ownership: false,
      borrowing: false,
      manual: true,
      details: "Manual memory allocation (malloc, calloc, realloc, free) on heap and stack."
    },
    concurrency_model: [
      "POSIX Threads (pthreads)",
      "C11 threads (threads.h)",
      "Atomic operations (stdatomic.h)"
    ],
    error_model: {
      exceptions: false,
      result_type: false,
      error_values: true,
      panic_recover: false,
      details: "Return integer status codes (0 for success, negative/non-zero for error), errno global."
    },
    best_suited_for: [
      "Operating system kernels (Linux, BSD)",
      "Embedded microcontrollers & RTOS",
      "Device drivers",
      "Language runtimes and base libraries"
    ]
  },
  zig: {
    versions: ["0.11", "0.12", "0.13+"],
    difficulty: "Intermediate-Advanced",
    execution: "Compiled (Native via LLVM)",
    official_docs: "https://ziglang.org/documentation/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "No hidden control flow, compile-time code execution (comptime), no operator overloading."
    },
    memory_model: {
      gc: false,
      ownership: false,
      borrowing: false,
      manual: true,
      details: "Explicit allocators (no hidden global allocator), defer & errdefer for leak-free cleanup."
    },
    concurrency_model: [
      "Async I/O (evented)",
      "OS Threads (std.Thread)",
      "Atomic primitives"
    ],
    error_model: {
      exceptions: false,
      result_type: true,
      error_values: true,
      panic_recover: false,
      details: "Error sets as values ('!T'), try keyword for propagation, catch expression."
    },
    best_suited_for: [
      "Modern systems programming without C baggage",
      "C/C++ drop-in cross-compiler (zig cc)",
      "High performance tools (Bun runtime, Ghostty terminal)",
      "Game development and embedded"
    ]
  },
  kotlin: {
    versions: ["1.9", "2.0+"],
    difficulty: "Intermediate",
    execution: "Compiled to JVM Bytecode / Native / JS",
    official_docs: "https://kotlinlang.org/docs/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "First-class null safety (T vs T?), smart casts, extension functions, data classes."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "Automated JVM garbage collection or Kotlin/Native ref-counted memory manager."
    },
    concurrency_model: [
      "Coroutines (suspend functions)",
      "Structured Concurrency",
      "Flow (Reactive Streams)",
      "Channels"
    ],
    error_model: {
      exceptions: true,
      result_type: true,
      error_values: false,
      panic_recover: false,
      details: "Unchecked exceptions; Result<T> type in standard library; runCatching idiom."
    },
    best_suited_for: [
      "Modern Android development (Google standard)",
      "JVM backend microservices (Ktor, Spring Boot)",
      "Multiplatform (KMP for iOS & Android shared logic)"
    ]
  },
  swift: {
    versions: ["5.9", "6.0+"],
    difficulty: "Intermediate",
    execution: "Compiled (Native LLVM)",
    official_docs: "https://www.swift.org/documentation/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "Protocol-oriented programming, optionals, value types (structs/enums), generics."
    },
    memory_model: {
      gc: false,
      ownership: true,
      borrowing: true,
      manual: false,
      details: "Automatic Reference Counting (ARC) with weak/unowned references; Swift 6 non-copyable types."
    },
    concurrency_model: [
      "Actors (data race safety)",
      "Async/Await",
      "Structured Tasks & TaskGroups",
      "Sendable protocol"
    ],
    error_model: {
      exceptions: false,
      result_type: true,
      error_values: false,
      panic_recover: false,
      details: "Typed throws with 'try', 'do-catch' pattern, Result<Success, Failure> enum."
    },
    best_suited_for: [
      "Apple ecosystem (iOS, macOS, watchOS, visionOS)",
      "Server-side Swift (Vapor)",
      "Systems tooling on Darwin"
    ]
  },
  csharp: {
    versions: [".NET 7", ".NET 8 LTS", ".NET 9"],
    difficulty: "Intermediate",
    execution: "Compiled to IL Bytecode (CLR JIT / Native AOT)",
    official_docs: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    type_system: {
      typing: "Static",
      strength: "Strong",
      inference: true,
      details: "Nullable reference types, pattern matching, records, LINQ, generics, Span<T>."
    },
    memory_model: {
      gc: true,
      ownership: false,
      borrowing: false,
      manual: false,
      details: "CLR generational garbage collector with support for Native AOT and stackalloc."
    },
    concurrency_model: [
      "Task-based Asynchronous Pattern (async/await)",
      "Thread pool & Channels",
      "PLINQ & Parallel.ForEach"
    ],
    error_model: {
      exceptions: true,
      result_type: false,
      error_values: false,
      panic_recover: false,
      details: "Structured exception handling (try / catch / finally / when filters)."
    },
    best_suited_for: [
      "Enterprise APIs & Cloud microservices (.NET / ASP.NET Core)",
      "Game development (Unity)",
      "Windows desktop software",
      "Cross-platform mobile (MAUI)"
    ]
  }
};

// Default generator based on paradigm and category
function generateFallbackProfile(lang) {
  const paradigms = (lang.paradigm || []).map(p => p.toLowerCase());
  const category = lang.category || '';
  
  const isStatic = paradigms.some(p => p.includes('static'));
  const isCompiled = paradigms.some(p => p.includes('compiled') || p.includes('native') || p.includes('assembled'));
  const isGc = !paradigms.some(p => p.includes('low-level') || p.includes('procedural') || lang.id === 'forth' || lang.id === 'assembly');
  const isOOP = paradigms.some(p => p.includes('oop'));
  const isFunctional = paradigms.some(p => p.includes('functional'));
  const isSystems = category === 'Systems';
  
  return {
    versions: [lang.version || "Current"],
    difficulty: isSystems ? "Intermediate-Advanced" : (isFunctional ? "Intermediate" : "Beginner-Intermediate"),
    execution: isCompiled ? "Compiled" : "Interpreted / VM",
    official_docs: `https://www.google.com/search?q=${encodeURIComponent(lang.name + ' programming language official documentation')}`,
    type_system: {
      typing: isStatic ? "Static" : "Dynamic",
      strength: "Strong",
      inference: isStatic,
      details: `${isStatic ? 'Static' : 'Dynamic'} typing conforming to ${lang.paradigm ? lang.paradigm.join(', ') : 'general'} paradigms.`
    },
    memory_model: {
      gc: isGc,
      ownership: false,
      borrowing: false,
      manual: !isGc,
      details: isGc ? "Managed runtime memory model." : "Direct memory management or stack allocation."
    },
    concurrency_model: [
      isSystems ? "Threads & Locks" : (isFunctional ? "Actor model / Immutable data" : "Event Loop / Async")
    ],
    error_model: {
      exceptions: !isSystems,
      result_type: isFunctional,
      error_values: isSystems,
      panic_recover: false,
      details: isSystems ? "Error codes and status return values." : "Exception or status value propagation."
    },
    best_suited_for: [
      category ? `${category} applications` : "General computing",
      ...(lang.paradigm || []).slice(0, 2)
    ]
  };
}

const completeProfiles = {};
registry.forEach(lang => {
  completeProfiles[lang.id] = {
    id: lang.id,
    name: lang.name,
    category: lang.category,
    paradigm: lang.paradigm,
    version: lang.version,
    file_extension: lang.file_extension,
    ...(specificProfiles[lang.id] || generateFallbackProfile(lang))
  };
});

fs.writeFileSync(
  path.join(__dirname, '../src/data/language-profiles.json'),
  JSON.stringify(completeProfiles, null, 2)
);

console.log(`Generated language-profiles.json for ${Object.keys(completeProfiles).length} languages.`);
