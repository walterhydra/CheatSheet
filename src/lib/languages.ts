export interface LanguageOption {
  label: string;
  prismKey: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { label: "Python", prismKey: "python" },
  { label: "C", prismKey: "c" },
  { label: "C++", prismKey: "cpp" },
  { label: "Java", prismKey: "java" },
  { label: "JavaScript", prismKey: "javascript" },
  { label: "TypeScript", prismKey: "typescript" },
  { label: "SQL", prismKey: "sql" },
  { label: "Bash", prismKey: "bash" },
  { label: "Go", prismKey: "go" },
  { label: "Rust", prismKey: "rust" },
  { label: "HTML", prismKey: "markup" },
  { label: "CSS", prismKey: "css" },
  { label: "JSON", prismKey: "json" },
  { label: "PHP", prismKey: "php" },
  { label: "Ruby", prismKey: "ruby" },
  { label: "Plain Text", prismKey: "plain" },
];

export function resolvePrismLanguage(language: string): string {
  const normalized = language.trim().toLowerCase();
  const aliasMap: Record<string, string> = {
    py: "python",
    python: "python",
    python3: "python",
    c: "c",
    "c++": "cpp",
    cpp: "cpp",
    cxx: "cpp",
    java: "java",
    js: "javascript",
    javascript: "javascript",
    ts: "typescript",
    typescript: "typescript",
    sql: "sql",
    postgresql: "sql",
    mysql: "sql",
    bash: "bash",
    sh: "bash",
    shell: "bash",
    go: "go",
    golang: "go",
    rust: "rust",
    rs: "rust",
    html: "markup",
    xml: "markup",
    css: "css",
    json: "json",
    php: "php",
    ruby: "ruby",
    rb: "ruby",
    text: "plain",
    "plain text": "plain",
    plaintext: "plain",
  };
  return aliasMap[normalized] ?? "plain";
}
