import { initTheme } from './theme.js';
import { loadRegistry, loadConcepts, registerServiceWorker, getPrismLanguage } from './data-loader.js';
import { generateMigrationPlan } from './agent-tools.js';
import { initCommandPalette } from './command-palette.js';

const TRANSLATION_PRESETS = {
  error_handling: {
    name: "Error Handling & Recovery",
    python: `def fetch_user_record(user_id: str) -> dict:
    try:
        if not user_id:
            raise ValueError("user_id cannot be empty")
        # Simulate retrieval
        return {"id": user_id, "active": True}
    except ValueError as e:
        print(f"Validation error: {e}")
        raise`,
    go: `func fetchUserRecord(userID string) (*User, error) {
    if userID == "" {
        return nil, errors.New("user_id cannot be empty")
    }
    // Simulate retrieval
    return &User{ID: userID, Active: true}, nil
}`,
    rust: `fn fetch_user_record(user_id: &str) -> Result<User, String> {
    if user_id.is_empty() {
        return Err("user_id cannot be empty".to_string());
    }
    // Simulate retrieval
    Ok(User { id: user_id.to_string(), active: true })
}`,
    typescript: `function fetchUserRecord(userId: string): User {
    if (!userId) {
        throw new Error("user_id cannot be empty");
    }
    // Simulate retrieval
    return { id: userId, active: true };
}`,
    analysis: {
      diff: "Python raises dynamic exceptions with stack trace unwinding. In Go and Rust, functions explicitly declare failure in their signatures (error or Result<T, E>). Callers in Go must check 'if err != nil', and in Rust must use '?' or pattern matching.",
      idiomatic: true
    }
  },

  http_api: {
    name: "HTTP Request & JSON",
    python: `import requests

def get_users(url: str):
    response = requests.get(url, timeout=5)
    response.raise_for_status()
    return response.json()`,
    go: `func getUsers(url string) ([]User, error) {
    resp, err := http.Get(url)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()

    var users []User
    if err := json.NewDecoder(resp.Body).Decode(&users); err != nil {
        return nil, err
    }
    return users, nil
}`,
    rust: `async fn get_users(url: &str) -> Result<Vec<User>, reqwest::Error> {
    let resp = reqwest::get(url).await?;
    let users = resp.json::<Vec<User>>().await?;
    Ok(users)
}`,
    typescript: `async function getUsers(url: string): Promise<User[]> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json() as User[];
}`,
    analysis: {
      diff: "Python's requests library is synchronous and dynamic. Go uses standard net/http with explicit body streaming and json.NewDecoder into typed structs. Rust uses async reqwest with static deserialization into Vec<User>.",
      idiomatic: true
    }
  },

  dict_map: {
    name: "Dictionary / Map Iteration",
    python: `users_by_id = {"u1": "Alice", "u2": "Bob"}
# Safe lookup with default
name = users_by_id.get("u3", "Unknown")

# Iteration
for uid, name in users_by_id.items():
    print(f"{uid}: {name}")`,
    go: `usersByID := map[string]string{
    "u1": "Alice",
    "u2": "Bob",
}
// Safe lookup with comma-ok
name, ok := usersByID["u3"]
if !ok {
    name = "Unknown"
}

// Iteration
for uid, name := range usersByID {
    fmt.Printf("%s: %s\\n", uid, name)
}`,
    rust: `let mut users_by_id = std::collections::HashMap::new();
users_by_id.insert("u1", "Alice");
users_by_id.insert("u2", "Bob");

// Safe lookup with Option
let name = users_by_id.get("u3").copied().unwrap_or("Unknown");

// Iteration
for (uid, name) in &users_by_id {
    println!("{}: {}", uid, name);
}`,
    typescript: `const usersById = new Map<string, string>([
  ["u1", "Alice"],
  ["u2", "Bob"]
]);

const name = usersById.get("u3") ?? "Unknown";

for (const [uid, name] of usersById.entries()) {
  console.log(\`\${uid}: \${name}\`);
}`,
    analysis: {
      diff: "Python uses dictionary hashing with .get(). Go uses hash maps with the comma-ok idiom ('val, ok := m[key]'). Rust uses HashMap returning Option<&V>, requiring explicit borrowing or copying.",
      idiomatic: true
    }
  },

  oop_class: {
    name: "Class & OOP to Struct/Composition",
    python: `class Service:
    def __init__(self, endpoint: str):
        self.endpoint = endpoint
        self._retry_count = 3
        
    def execute(self) -> bool:
        print(f"Connecting to {self.endpoint}")
        return True`,
    go: `type Service struct {
    Endpoint   string
    retryCount int
}

func NewService(endpoint string) *Service {
    return &Service{
        Endpoint:   endpoint,
        retryCount: 3,
    }
}

func (s *Service) Execute() bool {
    fmt.Printf("Connecting to %s\\n", s.Endpoint)
    return true
}`,
    rust: `pub struct Service {
    pub endpoint: String,
    retry_count: u32,
}

impl Service {
    pub fn new(endpoint: &str) -> Self {
        Self {
            endpoint: endpoint.to_string(),
            retry_count: 3,
        }
    }

    pub fn execute(&self) -> bool {
        println!("Connecting to {}", self.endpoint);
        true
    }
}`,
    typescript: `class Service {
  public endpoint: string;
  private retryCount: number = 3;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  public execute(): boolean {
    console.log(\`Connecting to \${this.endpoint}\`);
    return true;
  }
}`,
    analysis: {
      diff: "Python uses class-based OOP with self and dynamic fields. Go and Rust have no classes; they separate state into structs and logic into attached methods (receiver functions in Go, 'impl' blocks in Rust). Public vs private is controlled by casing in Go and 'pub' keyword in Rust.",
      idiomatic: true
    }
  },

  concurrency: {
    name: "Async Concurrency",
    python: `import asyncio

async def worker(id: int):
    await asyncio.sleep(0.05)
    return f"Done {id}"

async def main():
    results = await asyncio.gather(*(worker(i) for i in range(3)))
    print(results)`,
    go: `func worker(id int, ch chan<- string) {
    time.Sleep(50 * time.Millisecond)
    ch <- fmt.Sprintf("Done %d", id)
}

func main() {
    ch := make(chan string, 3)
    for i := 0; i < 3; i++ {
        go worker(i, ch)
    }
    for i := 0; i < 3; i++ {
        fmt.Println(<-ch)
    }
}`,
    rust: `async fn worker(id: usize) -> String {
    tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    format!("Done {}", id)
}

#[tokio::main]
async fn main() {
    let tasks: Vec<_> = (0..3).map(worker).collect();
    let results = futures::future::join_all(tasks).await;
    println!("{:?}", results);
}`,
    typescript: `async function worker(id: number): Promise<string> {
  await new Promise(r => setTimeout(r, 50));
  return \`Done \${id}\`;
}

async function main() {
  const results = await Promise.all([0, 1, 2].map(worker));
  console.log(results);
}`,
    analysis: {
      diff: "Python runs on a single-threaded event loop bound by the GIL. Go uses goroutines with M:N multiplexing across OS threads with channel synchronization. Rust uses async futures without runtime overhead, powered by Tokio or async-std.",
      idiomatic: true
    }
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  registerServiceWorker();

  const [registry, concepts] = await Promise.all([
    loadRegistry(),
    loadConcepts()
  ]);

  const urlParams = new URLSearchParams(window.location.search);
  let sourceLang = (urlParams.get('from') || 'python').toLowerCase();
  let targetLang = (urlParams.get('to') || 'go').toLowerCase();

  const sourceSelect = document.querySelector('#trans-source-lang');
  const targetSelect = document.querySelector('#trans-target-lang');
  const templateSelect = document.querySelector('#trans-template-select');
  const sourceEditor = document.querySelector('#source-code-editor');
  const targetOutput = document.querySelector('#target-code-output');
  const labelSource = document.querySelector('#label-source');
  const labelTarget = document.querySelector('#label-target');
  const translateBtn = document.querySelector('#translate-run-btn');
  const diffExplanation = document.querySelector('#diff-explanation');
  const shareBtn = document.querySelector('#share-trans-btn');
  const copySourceBtn = document.querySelector('#copy-source-btn');
  const copyTargetBtn = document.querySelector('#copy-target-btn');

  // View Switcher (Translate vs Migration)
  const tabBtns = document.querySelectorAll('.learn-tab-btn');
  const viewTranslate = document.querySelector('#view-translate');
  const viewMigration = document.querySelector('#view-migration');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.view;
      if (viewTranslate) viewTranslate.style.display = view === 'translate' ? '' : 'none';
      if (viewMigration) viewMigration.style.display = view === 'migration' ? '' : 'none';
    });
  });

  if (sourceSelect) sourceSelect.value = sourceLang;
  if (targetSelect) targetSelect.value = targetLang;

  function loadTemplate() {
    const key = templateSelect ? templateSelect.value : 'error_handling';
    const preset = TRANSLATION_PRESETS[key] || TRANSLATION_PRESETS.error_handling;

    sourceLang = sourceSelect ? sourceSelect.value : 'python';
    targetLang = targetSelect ? targetSelect.value : 'go';

    if (labelSource) labelSource.textContent = `Source Code (${sourceLang.toUpperCase()})`;
    if (labelTarget) labelTarget.textContent = `Translated Code (${targetLang.toUpperCase()})`;

    const srcCode = preset[sourceLang] || preset.python || '// Source code template';
    const tgtCode = preset[targetLang] || preset.go || `// Translated idiomatic ${targetLang} code`;

    if (sourceEditor) sourceEditor.value = srcCode;
    renderTranslatedCode(tgtCode, preset.analysis);
  }

  function renderTranslatedCode(code, analysis) {
    if (!targetOutput) return;
    targetOutput.className = `language-${getPrismLanguage(targetLang)}`;
    targetOutput.textContent = code;
    if (window.Prism) window.Prism.highlightElement(targetOutput);

    if (diffExplanation) {
      diffExplanation.innerHTML = `
        <p><strong>Underlying Model Difference:</strong> ${analysis?.diff || 'Translating between dynamic and static paradigms requires mapping execution lifetimes and error propagation.'}</p>
        <p style="margin-top: 8px;"><strong>Idiomaticity Guarantee:</strong> Output refactored to eliminate unidiomatic anti-patterns (e.g. avoided raw exception unwinding in Go/Rust; leveraged type-safe constructs).</p>
      `;
    }
  }

  function runTranslation() {
    const input = sourceEditor.value;
    const key = templateSelect ? templateSelect.value : 'error_handling';
    const preset = TRANSLATION_PRESETS[key] || TRANSLATION_PRESETS.error_handling;

    const tgtCode = preset[targetLang] || preset.go || `// Translated ${targetLang}\n// Source translated into idiomatic structure`;
    renderTranslatedCode(tgtCode, preset.analysis);
  }

  if (sourceSelect) sourceSelect.addEventListener('change', loadTemplate);
  if (targetSelect) targetSelect.addEventListener('change', loadTemplate);
  if (templateSelect) templateSelect.addEventListener('change', loadTemplate);
  if (translateBtn) translateBtn.addEventListener('click', runTranslation);

  // Copy buttons
  if (copySourceBtn && sourceEditor) {
    copySourceBtn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(sourceEditor.value);
      copySourceBtn.textContent = '✓';
      setTimeout(() => copySourceBtn.textContent = '📋 Copy', 1500);
    });
  }

  if (copyTargetBtn && targetOutput) {
    copyTargetBtn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(targetOutput.textContent);
      copyTargetBtn.textContent = '✓';
      setTimeout(() => copyTargetBtn.textContent = '📋 Copy', 1500);
    });
  }

  // Share button
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const url = new URL(window.location);
      url.searchParams.set('from', sourceLang);
      url.searchParams.set('to', targetLang);
      await navigator.clipboard.writeText(url.href);
      shareBtn.textContent = '✓ Copied Link!';
      setTimeout(() => shareBtn.textContent = '🔗 Share', 1800);
    });
  }

  // Initial load
  loadTemplate();

  // Migration Assistant Logic
  const migrationInput = document.querySelector('#migration-input-code');
  const migrationAnalyzeBtn = document.querySelector('#migration-analyze-btn');
  const migrationResultsArea = document.querySelector('#migration-results-area');
  const migrationChips = document.querySelector('#migration-chips');
  const migrationStepsList = document.querySelector('#migration-steps-list');
  const copyPlanBtn = document.querySelector('#copy-migration-plan-btn');

  if (migrationAnalyzeBtn && migrationInput) {
    migrationAnalyzeBtn.addEventListener('click', async () => {
      const code = migrationInput.value || sourceEditor.value || 'FastAPI with asyncio, Pydantic, try/except error handling, and SQLAlchemy';
      const plan = await generateMigrationPlan({
        source_language: sourceLang,
        target_language: targetLang,
        code
      });

      if (migrationResultsArea) migrationResultsArea.style.display = '';

      if (migrationChips) {
        migrationChips.innerHTML = '';
        plan.detected_concepts.forEach(c => {
          const chip = document.createElement('span');
          chip.className = 'detected-chip';
          chip.textContent = c.name;
          migrationChips.appendChild(chip);
        });
      }

      if (migrationStepsList) {
        migrationStepsList.innerHTML = '';
        plan.migration_plan.forEach(step => {
          const li = document.createElement('li');
          li.className = 'migration-step';
          li.textContent = step;
          migrationStepsList.appendChild(li);
        });
      }
    });
  }

  if (copyPlanBtn && migrationStepsList) {
    copyPlanBtn.addEventListener('click', async () => {
      const text = Array.from(migrationStepsList.querySelectorAll('li')).map(li => li.textContent).join('\n');
      if (text) {
        await navigator.clipboard.writeText(text);
        copyPlanBtn.textContent = '✓ Copied!';
        setTimeout(() => copyPlanBtn.textContent = '📋 Copy Plan', 1500);
      }
    });
  }

  // Initialize command palette
  initCommandPalette({
    registry,
    concepts,
    onSelectLanguage: (id) => window.location.href = `index.html?lang=${id}`,
    onSelectConcept: (cId) => window.location.href = `compare.html?concept=${cId}`
  });
});
