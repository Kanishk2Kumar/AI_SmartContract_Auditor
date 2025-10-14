import React, { useCallback, useMemo, useRef, useState } from "react";
import CodeBlock from './CodeBlock';

type AuditResponse = {
  auditReport: string
  revisedContract: string
}

const samplePlaceholder = `module advanced_todo_list_addr::advanced_todo_list {
    use std::bcs;
    use std::signer;
    use std::vector;
    use std::string::String;
    use aptos_std::string_utils;
    use aptos_framework::object;

    /// Todo list does not exist
    const E_TODO_LIST_DOES_NOT_EXIST: u64 = 1;
    /// Todo does not exist
    const E_TODO_DOES_NOT_EXIST: u64 = 2;
    /// Todo is already completed
    const E_TODO_ALREADY_COMPLETED: u64 = 3;

    struct UserTodoListCounter has key {
        counter: u64,
    }

    struct TodoList has key {
        owner: address,
        todos: vector<Todo>,
    }

    struct Todo has store, drop, copy {
        content: String,
        completed: bool,
    }

    fun init_module(_module_publisher: &signer) {
        // nothing to do here
    }

    public entry fun create_todo_list(sender: &signer) acquires UserTodoListCounter {
        let sender_address = signer::address_of(sender);
        let counter = if (exists<UserTodoListCounter>(sender_address)) {
            let counter = borrow_global<UserTodoListCounter>(sender_address);
            counter.counter
        } else {
            let counter = UserTodoListCounter { counter: 0 };
            move_to(sender, counter);
            0
        };
        let obj_holds_todo_list = object::create_named_object(
            sender,
            construct_todo_list_object_seed(counter),
        );
        let obj_signer = object::generate_signer(&obj_holds_todo_list);
        let todo_list = TodoList {
            owner: sender_address,
            todos: vector::empty(),
        };
        move_to(&obj_signer, todo_list);
        let counter = borrow_global_mut<UserTodoListCounter>(sender_address);
        counter.counter += 1;
    }

    public entry fun create_todo(sender: &signer, todo_list_idx: u64, content: String) acquires TodoList {
        let sender_address = signer::address_of(sender);
        let todo_list_obj_addr = object::create_object_address(
            &sender_address,
            construct_todo_list_object_seed(todo_list_idx)
        );
        assert_user_has_todo_list(todo_list_obj_addr);
        let todo_list = borrow_global_mut<TodoList>(todo_list_obj_addr);
        let new_todo = Todo {
            content,
            completed: false
        };
        todo_list.todos.push_back(new_todo);
    }

    public entry fun complete_todo(sender: &signer, todo_list_idx: u64, todo_idx: u64) acquires TodoList {
        let sender_address = signer::address_of(sender);
        let todo_list_obj_addr = object::create_object_address(
            &sender_address,
            construct_todo_list_object_seed(todo_list_idx)
        );
        assert_user_has_todo_list(todo_list_obj_addr);
        let todo_list = borrow_global_mut<TodoList>(todo_list_obj_addr);
        assert_user_has_given_todo(todo_list, todo_idx);
        let todo_record = todo_list.todos.borrow_mut(todo_idx);
        assert!(todo_record.completed == false, E_TODO_ALREADY_COMPLETED);
        todo_record.completed = true;
    }

    #[view]
    public fun get_todo_list_counter(sender: address): u64 acquires UserTodoListCounter {
        if (exists<UserTodoListCounter>(sender)) {
            let counter = borrow_global<UserTodoListCounter>(sender);
            counter.counter
        } else {
            0
        }
    }

    #[view]
    public fun get_todo_list_obj_addr(sender: address, todo_list_idx: u64): address {
        object::create_object_address(&sender, construct_todo_list_object_seed(todo_list_idx))
    }

    #[view]
    public fun has_todo_list(sender: address, todo_list_idx: u64): bool {
        let todo_list_obj_addr = get_todo_list_obj_addr(sender, todo_list_idx);
        exists<TodoList>(todo_list_obj_addr)
    }

    #[view]
    public fun get_todo_list(sender: address, todo_list_idx: u64): (address, u64) acquires TodoList {
        let todo_list_obj_addr = get_todo_list_obj_addr(sender, todo_list_idx);
        assert_user_has_todo_list(todo_list_obj_addr);
        let todo_list = borrow_global<TodoList>(todo_list_obj_addr);
        (todo_list.owner, todo_list.todos.length())
    }

    #[view]
    public fun get_todo(sender: address, todo_list_idx: u64, todo_idx: u64): (String, bool) acquires TodoList {
        let todo_list_obj_addr = get_todo_list_obj_addr(sender, todo_list_idx);
        assert_user_has_todo_list(todo_list_obj_addr);
        let todo_list = borrow_global<TodoList>(todo_list_obj_addr);
        assert!(todo_idx < todo_list.todos.length(), E_TODO_DOES_NOT_EXIST);
        let todo_record = todo_list.todos.borrow(todo_idx);
        (todo_record.content, todo_record.completed)
    }

    fun assert_user_has_todo_list(user_addr: address) {
        assert!(exists<TodoList>(user_addr), E_TODO_LIST_DOES_NOT_EXIST);
    }

    fun assert_user_has_given_todo(todo_list: &TodoList, todo_id: u64) {
        assert!(todo_id < todo_list.todos.length(), E_TODO_DOES_NOT_EXIST);
    }
    
    fun construct_todo_list_object_seed(counter: u64): vector<u8> {
        bcs::to_bytes(&string_utils::format2(&b"{}_{}", @advanced_todo_list_addr, counter))
    }
}
`

function downloadTextFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime + ";charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

const App: React.FC = () => {
  const [mode, setMode] = useState<"paste" | "upload">("paste")
  const [contractText, setContractText] = useState<string>("")
  const [intent, setIntent] = useState<string>("This is an advanced todo list contract for the Aptos blockchain. Please check for security, correctness, and gas optimizations.");
  const [filename, setFilename] = useState<string>("advanced_todo.move")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<AuditResponse | null>(null)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const disabled = useMemo(() => loading || !contractText.trim() || !intent.trim(), [loading, contractText, intent]);

  const onFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      setError(null)
      setFilename(file.name)
      const text = await file.text()
      setContractText(text)
      setMode("upload")
    } catch (err) {
      setError("Failed to read file.")
    }
  }, [])

  const handleTest = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      setResult(null)

      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: contractText,
          filename,
          language: "move",
          intent: intent,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Request failed")
      }

      const data = (await res.json()) as AuditResponse
      setResult(data)
    } catch (err: any) {
      setError(err?.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }, [contractText, filename, intent])

  const handleClear = useCallback(() => {
    setContractText("")
    setIntent("This is an advanced todo list contract for the Aptos blockchain. Please check for security, correctness, and gas optimizations.")
    setResult(null)
    setError(null)
    setFilename("contract.move")
    if (fileInputRef.current) fileInputRef.current.value = ""
  }, [])

  return (
    <div className="grid gap-6 p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto font-sans text-gray-200">
      <header className="text-center mb-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Move Smart Contract Auditor
        </h1>
        <p className="mt-4 text-lg text-gray-400 max-w-3xl mx-auto">
          Audit your Move smart contracts using AI. Paste your code or upload a file to get a comprehensive security analysis and a revised version of your contract.
        </p>
      </header>

      <section className="rounded-lg border border-gray-700 bg-gray-800/50">
        <div className="flex items-center justify-between flex-wrap gap-2 px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`rounded-md px-3 py-1.5 text-sm ${mode === "paste" ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
              onClick={() => setMode("paste")}
              aria-pressed={mode === "paste"}
            >
              Paste
            </button>
            <button
              type="button"
              className={`rounded-md px-3 py-1.5 text-sm ${mode === "upload" ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
              onClick={() => setMode("upload")}
              aria-pressed={mode === "upload"}
            >
              Upload
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              className="rounded-md bg-gray-600 px-3 py-1.5 text-sm text-gray-200 hover:bg-gray-500"
              onClick={() => setContractText(samplePlaceholder)}
              aria-label="Insert example contract"
            >
              Load Example
            </button>
            <button
              type="button"
              className="rounded-md bg-gray-700 px-3 py-1.5 text-sm text-gray-200 hover:bg-gray-600"
              onClick={handleClear}
            >
              Clear
            </button>
            <button
              type="button"
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleTest}
              disabled={disabled}
            >
              {loading ? "Auditing…" : "Audit Contract"}
            </button>
          </div>
        </div>

        <div className="border-t border-gray-700 px-4 py-4">
          {mode === "upload" ? (
            <div className="grid gap-4">
                <div>
                    <label htmlFor="contractFile" className="text-sm text-gray-400 mb-2 block">
                        Upload Move file (.move)
                    </label>
                    <input
                        id="contractFile"
                        ref={fileInputRef}
                        type="file"
                        accept=".move,.txt"
                        onChange={onFileChange}
                        className="block w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="text-xs text-gray-500 mt-2">Selected: {filename || "—"}</p>
                </div>
                <div>
                    <label htmlFor="intent-upload" className="text-sm text-gray-400 mb-2 block">
                        Contract Intent (Describe what the contract should do)
                    </label>
                     <textarea
                        id="intent-upload"
                        value={intent}
                        onChange={(e) => setIntent(e.target.value)}
                        rows={3}
                        className="w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., 'A simple escrow contract that holds funds...'"
                    />
                </div>
                 <textarea
                    value={contractText}
                    onChange={(e) => setContractText(e.target.value)}
                    rows={14}
                    className="mt-2 h-64 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 font-mono text-sm placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="File preview or edits appear here…"
                    aria-label="Contract content"
                />
            </div>
          ) : (
            <div className="grid gap-4">
              <div>
                <label htmlFor="contractText" className="text-sm text-gray-400 mb-2 block">
                  Paste your Move smart contract
                </label>
                <textarea
                  id="contractText"
                  value={contractText}
                  onChange={(e) => setContractText(e.target.value)}
                  rows={16}
                  className="h-72 w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 font-mono text-sm placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                  placeholder={samplePlaceholder}
                  aria-label="Smart contract source code"
                />
              </div>
               <div>
                  <label htmlFor="intent-paste" className="text-sm text-gray-400 mb-2 block">
                      Contract Intent (Describe what the contract should do)
                  </label>
                  <textarea
                      id="intent-paste"
                      value={intent}
                      onChange={(e) => setIntent(e.target.value)}
                      rows={3}
                      className="w-full rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., 'A simple escrow contract that holds funds...'"
                  />
              </div>
              <div className="grid max-w-sm gap-1">
                <label htmlFor="filename" className="text-sm text-gray-400">
                  Output filename
                </label>
                <input
                  id="filename"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  className="rounded-md border border-gray-600 bg-gray-900 px-3 py-2 text-sm placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="contract.move"
                />
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="border-t border-gray-700 px-4 py-3">
            <div
              role="alert"
              className="rounded-md border border-red-700 bg-red-900/50 px-3 py-2 text-sm text-red-300"
            >
              {error}
            </div>
          </div>
        )}
      </section>

      {result && (
        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-lg border border-gray-700 bg-gray-800/50">
            <div className="flex items-center justify-between px-4 py-3">
              <h2 className="text-base font-medium text-white">Audit Report</h2>
              <button
                className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                onClick={() => downloadTextFile("audit-report.md", result.auditReport, "text/markdown")}
              >
                Download .md
              </button>
            </div>
            <div className="border-t border-gray-700 p-4">
              <pre className="max-h-[480px] overflow-auto whitespace-pre-wrap rounded-md bg-gray-900 p-3 text-sm text-gray-300">
                {result.auditReport}
              </pre>
            </div>
          </article>

          <article className="rounded-lg border border-gray-700 bg-gray-800/50">
            <div className="flex items-center justify-between px-4 py-3">
              <h2 className="text-base font-medium text-white">Revised Smart Contract</h2>
              <button
                className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                onClick={() =>
                  downloadTextFile(
                    filename.replace(/\.md$/, "").replace(/\.\w+$/, "") + ".move",
                    result.revisedContract,
                    "text/plain"
                  )
                }
              >
                Download .move
              </button>
            </div>
            <div className="border-t border-gray-700 p-4">
              <CodeBlock code={result.revisedContract} language="rust" />
            </div>
          </article>
        </section>
      )}
    </div>
  )
}

export default App;