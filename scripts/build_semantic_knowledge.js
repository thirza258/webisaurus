const fs = require('fs');
const path = require('path');

const semanticKnowledge = {
  concepts: {
    error_handling: {
      concept_id: "error_handling",
      name: "Error Handling & Recovery",
      description: "How languages represent failure conditions, propagate errors, and restore program stability.",
      relationships: ["conditionals", "functions", "pattern_matching"],
      paradigms: {
        exception_based: {
          languages: ["python", "javascript", "java", "csharp", "ruby", "php", "cpp"],
          model_name: "Exception Unwinding",
          mechanism: "try / catch / finally blocks with stack trace propagation.",
          tradeoffs: "Separates happy path from error logic cleanly, but makes control flow invisible and introduces runtime unwinding overhead."
        },
        explicit_value: {
          languages: ["go", "c", "zig", "vlang"],
          model_name: "Explicit Return Values",
          mechanism: "Errors are ordinary values returned alongside results (e.g. (val, err)).",
          tradeoffs: "Every failure point is completely visible in code ('if err != nil'); can become repetitive or verbosely boilerplate."
        },
        algebraic_result: {
          languages: ["rust", "swift", "kotlin", "haskell", "scala", "ocaml"],
          model_name: "Monadic Result<T, E> & Option<T>",
          mechanism: "Types represent success or failure exhaustively enforced at compile time.",
          tradeoffs: "Zero-cost abstractions with complete compile-time type safety; requires understanding algebraic types and combinators."
        }
      },
      idioms: {
        python: [
          "EAFP: Easier to Ask for Forgiveness than Permission (try / except).",
          "Catch specific exceptions; avoid bare 'except:' which swallows SystemExit/KeyboardInterrupt."
        ],
        go: [
          "Check errors immediately: if err != nil { return ..., fmt.Errorf(\"action failed: %w\", err) }.",
          "Wrap errors using %w in fmt.Errorf to preserve error chains for errors.Is / errors.As.",
          "Never ignore error returns with underscore (_) in production code."
        ],
        rust: [
          "Use the '?' operator for early return propagation in functions returning Result<T, E>.",
          "Reserve unwrap() and expect() for tests and mathematically unreachable invariants.",
          "Use thiserror for library errors and anyhow for application binaries."
        ],
        typescript: [
          "Use union types { ok: true, data: T } | { ok: false, error: E } for domain business errors.",
          "Always check 'err instanceof Error' inside catch blocks because in JS any value can be thrown."
        ],
        java: [
          "Use Try-With-Resources for AutoCloseable resources (streams, connections).",
          "Prefer standard runtime unchecked exceptions over deeply nested checked exception chains."
        ]
      },
      common_mistakes: {
        python: {
          mistake: "Swallowing exceptions with 'pass'.",
          why: "Quickly suppressing tracebacks during development.",
          preferred: "Log the exception with traceback or raise a custom domain exception from it."
        },
        go: {
          mistake: "Ignoring returned errors with '_' blank identifier.",
          why: "Assuming simple operations (like close or write) cannot fail.",
          preferred: "Always check or log errors; unhandled errors cause nil pointer dereference panics later."
        },
        rust: {
          mistake: "Overusing '.unwrap()' in production code.",
          why: "Bypasses dealing with Result/Option quickly.",
          preferred: "Handle errors with '?' operator, 'match', or '.unwrap_or_default()'."
        },
        typescript: {
          mistake: "Assuming caught error is typed as Error.",
          why: "TypeScript catch variables default to 'unknown' or 'any'.",
          preferred: "Narrow using 'if (err instanceof Error)' before reading err.message."
        }
      }
    },
    variables: {
      concept_id: "variables",
      name: "Variables & Mutability",
      description: "How languages declare values, enforce immutability, and manage variable scope.",
      relationships: ["data_types", "type_casting"],
      paradigms: {
        mutable_by_default: {
          languages: ["python", "javascript", "go", "java", "c", "cpp"],
          model_name: "Mutable by Default",
          mechanism: "Reassignment is allowed unless explicitly declared const/final."
        },
        immutable_by_default: {
          languages: ["rust", "clojure", "haskell", "elixir", "scala", "ocaml"],
          model_name: "Immutable by Default",
          mechanism: "Bindings cannot change unless explicitly annotated (e.g. 'let mut')."
        }
      },
      idioms: {
        python: [
          "Use ALL_CAPS naming convention for constants.",
          "Use typing.Final to document immutable constants in type checkers."
        ],
        go: [
          "Use ':=' short declaration inside functions, 'var' for package level or zero-value declaration.",
          "Constants created with 'const' and 'iota' enum counter."
        ],
        rust: [
          "Keep variables immutable by default; only add 'mut' when strictly necessary.",
          "Use variable shadowing ('let x = ...') to perform transformations without mutability."
        ],
        typescript: [
          "Prefer 'const' by default, only use 'let' when reassignment is required, never use 'var'.",
          "Use 'as const' assertions for immutable literal tuple values."
        ]
      },
      common_mistakes: {
        python: {
          mistake: "Using mutable default arguments in functions (e.g. def fn(items=[]):).",
          why: "The default list is instantiated once at function definition time, sharing state across calls.",
          preferred: "Use def fn(items=None): if items is None: items = []"
        },
        go: {
          mistake: "Re-declaring variable in inner scope with ':=' shadowing outer variable.",
          why: "Accidentally creating a new local variable when intending to update the outer one.",
          preferred: "Be aware of scope boundaries when using multi-value assignment with err."
        },
        rust: {
          mistake: "Making a binding 'mut' when shadowing would be safer.",
          why: "Carrying unnecessary mutable state across lines of code.",
          preferred: "Shadow the variable: let data = parse(data); rather than let mut data."
        }
      }
    },
    functions: {
      concept_id: "functions",
      name: "Functions, Signatures & Closures",
      description: "Defining callable units of execution, argument passing, return contracts, and lexical closures.",
      relationships: ["variables", "oop_classes", "modules_import"],
      idioms: {
        python: [
          "Use keyword-only arguments (*, arg) to prevent call-site confusion on booleans.",
          "Always annotate arguments and return types for library interfaces."
        ],
        go: [
          "Accept interfaces, return concrete structs.",
          "Return errors as the last return value in multi-value signatures."
        ],
        rust: [
          "Pass borrowed references (&str, &[T]) rather than owned types (String, Vec<T>) for read-only access.",
          "Implicit return on the last expression without a semicolon."
        ],
        typescript: [
          "Use object destructuring for functions with more than 2-3 parameters.",
          "Leverage generic type parameters for reusable higher-order utilities."
        ]
      },
      common_mistakes: {
        go: {
          mistake: "Returning a pointer to an interface.",
          why: "Confusing concrete pointer semantics with interface pointer semantics.",
          preferred: "Interfaces in Go already hold pointers internally; return interface values directly."
        },
        rust: {
          mistake: "Passing String instead of &str when not taking ownership.",
          why: "Forces the caller to clone heap-allocated memory.",
          preferred: "Accept &str or AsRef<str>."
        }
      }
    },
    maps: {
      concept_id: "maps",
      name: "Dictionaries & Hash Maps",
      description: "Key-value associative collections and hash table semantics.",
      relationships: ["arrays", "lists"],
      idioms: {
        python: [
          "Use dict.get(key, default) for safe retrieval.",
          "Use dict comprehension {k: v for k, v in items} for declarative transforms."
        ],
        go: [
          "Use comma-ok idiom: val, ok := m[key]; if !ok { ... }.",
          "Pre-allocate map size with make(map[K]V, hint) when item count is known."
        ],
        rust: [
          "Use the Entry API: map.entry(key).or_insert_with(default_fn) to avoid multiple lookups.",
          "Use HashMap::with_capacity(n) to prevent repeated re-hashing."
        ]
      },
      common_mistakes: {
        go: {
          mistake: "Writing to a nil map (var m map[string]int; m[\"a\"] = 1).",
          why: "Reading from nil map returns zero value, but writing causes an immediate runtime panic.",
          preferred: "Always initialize with make(map[string]int) or map literal {} before writing."
        },
        python: {
          mistake: "Accessing missing key directly with d[key] causing KeyError.",
          why: "Assuming key is present without defensive checks.",
          preferred: "Use d.get(key) or 'if key in d:'."
        }
      }
    }
  },

  learning_paths: {
    "python_to_go": {
      from: "python",
      to: "go",
      title: "Learn Go for Python Developers",
      subtitle: "From dynamic scripting to compiled, cloud-native concurrent systems",
      description: "Master Go's explicit type system, compile-time rigor, goroutines, and error values while unlearning OOP inheritance and dynamic monkey-patching.",
      mental_model_shift: [
        {
          concept: "Error Handling",
          python_mindset: "Exceptions bubble up automatically until caught in try/except.",
          go_mindset: "Errors are values. Every function that can fail returns (val, error). You MUST check it right away with 'if err != nil'."
        },
        {
          concept: "Object Oriented Design",
          python_mindset: "Classes, multiple inheritance, method overriding, super().",
          go_mindset: "No classes. Structs hold data, methods are attached functions. Polymorphism is achieved via implicit structural interfaces."
        },
        {
          concept: "Concurrency",
          python_mindset: "GIL limitations, asyncio event loop, await everywhere, multiprocessing.",
          go_mindset: "Goroutines are ultra-lightweight (2KB stack). Fire-and-forget with 'go worker()', synchronize with channels and CSP model."
        },
        {
          concept: "Types & Compilation",
          python_mindset: "Dynamic duck typing evaluated at runtime.",
          go_mindset: "Static, compiled directly to a single static binary. Compiler catches mistakes before code ever runs."
        }
      ],
      transferable_skills: [
        "Core imperative control flow (loops, if/else, math operators)",
        "Hash map and slice/list mental models",
        "Function parameters and first-class functions",
        "Clean, formatted code conventions (gofmt is like black/pep8)"
      ],
      new_hurdles: [
        "Pointers (& and *) and pass-by-value semantics",
        "Explicit error handling on nearly every standard library call",
        "Interfaces without 'implements' keyword (structural satisfaction)",
        "Package-level visibility (Uppercase = Public, lowercase = private)",
        "Channels, selects, and race condition prevention"
      ],
      lessons: [
        {
          id: "lesson_1",
          title: "1. Variables, Static Typing & Short Declaration",
          summary: "Say goodbye to untyped variables; learn ':=' and zero-values.",
          python_code: "# Python dynamically assigns\nname = \"Alice\"\nage = 30\nscore = 95.5\nis_active = True",
          go_code: "// Go infers types with := inside functions\nname := \"Alice\"       // string\nage := 30             // int\nscore := 95.5         // float64\nisActive := true      // bool\n\n// Zero-value initialization\nvar count int         // 0\nvar ready bool        // false",
          explanation: "In Go, variables have static types. Inside functions, the `:=` operator declares and infers the type. Declaring with `var` defaults to the type's zero value (0, \"\", false, nil)."
        },
        {
          id: "lesson_2",
          title: "2. The Go Error Pattern vs Python Exceptions",
          summary: "Unlearning try/except and embracing explicit return values.",
          python_code: "def divide(a, b):\n    if b == 0:\n        raise ValueError(\"cannot divide by zero\")\n    return a / b\n\ntry:\n    res = divide(10, 0)\nexcept ValueError as e:\n    print(f\"Error: {e}\")",
          go_code: "func divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, fmt.Errorf(\"cannot divide by zero\")\n    }\n    return a / b, nil\n}\n\nres, err := divide(10, 0)\nif err != nil {\n    log.Printf(\"Error: %v\", err)\n    return\n}\nfmt.Println(\"Result:\", res)",
          explanation: "Go functions return multiple values. Errors are returned as the final value. Calling code immediately checks `if err != nil`."
        },
        {
          id: "lesson_3",
          title: "3. Structs & Methods vs Python Classes",
          summary: "How Go replaces class inheritance with composition and receiver functions.",
          python_code: "class User:\n    def __init__(self, name: str, age: int):\n        self.name = name\n        self.age = age\n        \n    def is_adult(self) -> bool:\n        return self.age >= 18",
          go_code: "type User struct {\n    Name string\n    Age  int\n}\n\n// Receiver function (method)\nfunc (u User) IsAdult() bool {\n    return u.Age >= 18\n}\n\nu := User{Name: \"Alice\", Age: 30}\nfmt.Println(u.IsAdult())",
          explanation: "Go uses `struct` to group fields. Methods are declared with a receiver `(u User)` before the function name."
        },
        {
          id: "lesson_4",
          title: "4. Goroutines & Channels vs Asyncio",
          summary: "True parallel concurrency without GIL or event-loop async/await pollution.",
          python_code: "import asyncio\n\nasync def fetch_item(i):\n    await asyncio.sleep(0.1)\n    return f\"Item {i}\"\n\nasync def main():\n    results = await asyncio.gather(\n        fetch_item(1),\n        fetch_item(2)\n    )\n    print(results)\n\nasyncio.run(main())",
          go_code: "func fetchItem(i int, ch chan<- string) {\n    time.Sleep(100 * time.Millisecond)\n    ch <- fmt.Sprintf(\"Item %d\", i)\n}\n\nfunc main() {\n    ch := make(chan string, 2)\n    go fetchItem(1, ch)\n    go fetchItem(2, ch)\n    \n    item1 := <-ch\n    item2 := <-ch\n    fmt.Println(item1, item2)\n}",
          explanation: "Prefixing any function call with `go` launches it as a concurrent goroutine. Goroutines communicate safely using channels."
        }
      ],
      practice_exercises: [
        {
          id: "py_go_ex1",
          title: "Safe Map Access with Error Handling",
          instruction: "Write a Go function `LookupUser(db map[string]string, id string) (string, error)` that checks if the user ID exists in the map. If it exists, return the name and `nil`. If not, return an empty string and an error with message 'user not found'.",
          starter_code: "package main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc LookupUser(db map[string]string, id string) (string, error) {\n    // TODO: implement comma-ok idiom and error return\n    return \"\", nil\n}",
          solution: "func LookupUser(db map[string]string, id string) (string, error) {\n    name, ok := db[id]\n    if !ok {\n        return \"\", errors.New(\"user not found\")\n    }\n    return name, nil\n}",
          hint: "Use the comma-ok idiom: val, ok := db[id]. Check if !ok, then return errors.New(...)."
        },
        {
          id: "py_go_ex2",
          title: "Struct Method Implementation",
          instruction: "Define a struct `Rectangle` with `Width` and `Height` (float64). Implement a method `Area() float64` that computes and returns the area.",
          starter_code: "package main\n\ntype Rectangle struct {\n    // TODO: fields\n}\n\n// TODO: method Area",
          solution: "type Rectangle struct {\n    Width  float64\n    Height float64\n}\n\nfunc (r Rectangle) Area() float64 {\n    return r.Width * r.Height\n}",
          hint: "Syntax: func (r Rectangle) Area() float64 { return r.Width * r.Height }"
        }
      ]
    },

    "python_to_rust": {
      from: "python",
      to: "rust",
      title: "Learn Rust for Python Developers",
      subtitle: "From high-level managed scripting to zero-cost fearless systems code",
      description: "Understand compile-time memory safety, ownership, borrowing, and exhaustive pattern matching without a garbage collector.",
      mental_model_shift: [
        {
          concept: "Memory & Lifetime",
          python_mindset: "Everything is a reference on the heap managed by automatic garbage collection.",
          go_mindset: "Values have a single owner. When the owner goes out of scope, memory is freed immediately. References (&) borrow access."
        },
        {
          concept: "Null & Exceptions",
          python_mindset: "None can be assigned to anything. Unhandled conditions raise exceptions.",
          rust_mindset: "No Null pointer. Missing values are Option<T>. Failures are Result<T, E>. Both MUST be handled exhaustively."
        },
        {
          concept: "Mutability",
          python_mindset: "Variables can be reassigned and mutated anywhere.",
          rust_mindset: "Variables and references are immutable by default. Mutability must be explicitly declared with 'mut'."
        }
      ],
      transferable_skills: [
        "Iterators and functional sequence processing (map, filter)",
        "List comprehensions translate naturally to Rust iterator chains",
        "Package management (cargo is like a unified pip + venv + pytest + poetry)"
      ],
      new_hurdles: [
        "The Borrow Checker and lifetime annotations ('a)",
        "Distinction between &str (borrowed slice) and String (owned buffer)",
        "Enums with associated data (Algebraic Data Types)",
        "Exhaustive pattern matching with match",
        "Error handling with Result, Option, and ?"
      ],
      lessons: [
        {
          id: "lesson_1",
          title: "1. Immutability & Types",
          summary: "Why Rust variables are immutable by default.",
          python_code: "x = 5\nx = 10  # Reassignment is trivial",
          go_code: "let x = 5;\n// x = 10; -> COMPILE ERROR: cannot assign twice to immutable variable\n\nlet mut y = 5;\ny = 10; // OK because of 'mut'",
          explanation: "In Rust, `let` binds immutably. You must explicitly write `let mut` if you intend to reassign."
        },
        {
          id: "lesson_2",
          title: "2. Ownership & Moving vs Borrowing",
          summary: "How Rust guarantees memory safety without a garbage collector.",
          python_code: "# Both point to the same list\ns1 = [1, 2, 3]\ns2 = s1\ns1.append(4)\nprint(s2) # [1, 2, 3, 4]",
          go_code: "let s1 = String::from(\"hello\");\nlet s2 = s1; // Ownership MOVED to s2\n// println!(\"{}\", s1); -> COMPILE ERROR! s1 is invalid!\n\n// To borrow without moving:\nlet s3 = &s2; // Borrow as read-only reference\nprintln!(\"{s2} and {s3}\");",
          explanation: "Assigning non-primitive types moves ownership. The previous owner cannot be accessed. To share data without taking ownership, borrow with `&`."
        },
        {
          id: "lesson_3",
          title: "3. Result<T, E> and the '?' Operator",
          summary: "Exhaustive, compile-time error propagation.",
          python_code: "def parse_int(s: str) -> int:\n    return int(s)\n\ntry:\n    val = parse_int(\"42\")\nexcept ValueError:\n    val = 0",
          rust_code: "fn parse_int(s: &str) -> Result<i32, std::num::ParseIntError> {\n    s.parse::<i32>()\n}\n\n// Pattern match or unwrap_or\nlet val = parse_int(\"42\").unwrap_or(0);\n\n// Or propagate with '?':\nfn load_number(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let num = s.parse::<i32>()?;\n    Ok(num * 2)\n}",
          explanation: "Rust uses Result<T, E>. The `?` operator unpacks `Ok(val)` or immediately returns `Err(err)` from the enclosing function."
        }
      ],
      practice_exercises: [
        {
          id: "py_rust_ex1",
          title: "Option Handling with Pattern Matching",
          instruction: "Write a Rust function `get_discount(is_vip: bool) -> Option<u32>` that returns `Some(20)` if `is_vip` is true, or `None` if false.",
          starter_code: "fn get_discount(is_vip: bool) -> Option<u32> {\n    // TODO: return Some or None\n}",
          solution: "fn get_discount(is_vip: bool) -> Option<u32> {\n    if is_vip {\n        Some(20)\n    } else {\n        None\n    }\n}",
          hint: "Wrap the number in Some(20) or return None."
        }
      ]
    },

    "javascript_to_typescript": {
      from: "javascript",
      to: "typescript",
      title: "Learn TypeScript for JavaScript Developers",
      subtitle: "Add structural typing, interfaces, and compile-time confidence to JavaScript",
      description: "Scale JavaScript applications with static types, interfaces, generics, and strict null safety.",
      mental_model_shift: [
        {
          concept: "Types",
          python_mindset: "Runtime objects have dynamic shape, any property can be attached.",
          typescript_mindset: "Contracts are declared with type aliases or interfaces. The compiler validates every property access."
        },
        {
          concept: "Compilation",
          python_mindset: "Run directly in Node/Browser.",
          typescript_mindset: "Transpiled (tsc/esbuild) to clean JavaScript; all type annotations are stripped at runtime with zero overhead."
        }
      ],
      transferable_skills: [
        "100% of existing JavaScript syntax, async/await, DOM APIs, and npm libraries",
        "Object and array destructuring",
        "Modern ES modules"
      ],
      new_hurdles: [
        "Discriminated unions and type narrowing",
        "Generics (<T>)",
        "Strict null checks (undefined vs null vs string)",
        "tsconfig.json compiler options"
      ],
      lessons: [
        {
          id: "lesson_1",
          title: "1. Basic Type Annotations & Interfaces",
          summary: "Define shapes for objects and functions.",
          python_code: "// JavaScript: untyped\nfunction createUser(name, age) {\n  return { name, age, active: true };\n}",
          go_code: "// TypeScript: strict contract\ninterface User {\n  name: string;\n  age: number;\n  active: boolean;\n}\n\nfunction createUser(name: string, age: number): User {\n  return { name, age, active: true };\n}",
          explanation: "Interfaces define expected shapes. Passing wrong types triggers instant compiler diagnostics."
        }
      ],
      practice_exercises: [
        {
          id: "js_ts_ex1",
          title: "Typed Function Contract",
          instruction: "Define an interface `ApiResponse<T>` with properties `status: number`, `data: T`, and `error?: string`. Then type a function `formatResponse`.",
          starter_code: "interface ApiResponse<T> {\n  // TODO\n}",
          solution: "interface ApiResponse<T> {\n  status: number;\n  data: T;\n  error?: string;\n}",
          hint: "Use <T> for generic data and error? for optional string."
        }
      ]
    }
  },

  migration_catalog: {
    "python_to_go": {
      source: "python",
      target: "go",
      rules: [
        {
          source_pattern: "try: ... except Exception as e: ...",
          target_pattern: "val, err := fn(); if err != nil { ... }",
          concept: "error_handling",
          description: "Replace exception unwinding with explicit return values and immediate error checks."
        },
        {
          source_pattern: "class MyService: def __init__(self, db): ...",
          target_pattern: "type MyService struct { db DB }; func NewMyService(db DB) *MyService { ... }",
          concept: "oop_classes",
          description: "Replace classes with structs, constructor functions, and attached receiver methods."
        },
        {
          source_pattern: "asyncio.gather(*tasks)",
          target_pattern: "var wg sync.WaitGroup; go func() { ... }()",
          concept: "concurrency",
          description: "Replace asyncio task groups with lightweight goroutines and sync.WaitGroup or errgroup."
        },
        {
          source_pattern: "user = {'id': 1, 'name': 'Alice'}",
          target_pattern: "user := map[string]interface{}{\"id\": 1, \"name\": \"Alice\"} OR type User struct",
          concept: "maps",
          description: "Replace arbitrary dynamic dicts with typed structs for domain entities or typed maps."
        }
      ]
    },
    "python_to_rust": {
      source: "python",
      target: "rust",
      rules: [
        {
          source_pattern: "try / except",
          target_pattern: "fn() -> Result<T, E> with '?' operator",
          concept: "error_handling",
          description: "Convert exceptions into Result<T, E> and use ? for propagation."
        },
        {
          source_pattern: "data = [x * 2 for x in items if x > 0]",
          target_pattern: "let data: Vec<_> = items.iter().filter(|&&x| x > 0).map(|&x| x * 2).collect();",
          concept: "iterators",
          description: "Convert list comprehensions into zero-cost iterator chains (iter -> filter -> map -> collect)."
        }
      ]
    }
  }
};

fs.writeFileSync(
  path.join(__dirname, '../src/data/semantic-knowledge.json'),
  JSON.stringify(semanticKnowledge, null, 2)
);

console.log('Generated semantic-knowledge.json successfully.');
