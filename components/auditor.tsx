import React, { useCallback, useMemo, useRef, useState } from "react";
import CodeBlock from './CodeBlock';

type AuditResponse = {
  auditReport: string
  revisedContract: string
}

const samplePlaceholder = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AdvancedTodoList {
    struct Todo {
        string content;
        bool completed;
    }
    
    struct TodoList {
        address owner;
        Todo[] todos;
    }
    
    mapping(address => uint256) public userTodoListCounter;
    mapping(address => mapping(uint256 => TodoList)) public userTodoLists;
    
    error TodoListDoesNotExist();
    error TodoDoesNotExist();
    error TodoAlreadyCompleted();
    error NotOwner();
    
    event TodoListCreated(address indexed user, uint256 listId);
    event TodoAdded(address indexed user, uint256 listId, uint256 todoId);
    event TodoCompleted(address indexed user, uint256 listId, uint256 todoId);
    
    modifier onlyListOwner(address user, uint256 listId) {
        if (userTodoLists[user][listId].owner != user) revert NotOwner();
        _;
    }
    
    modifier listExists(address user, uint256 listId) {
        if (userTodoLists[user][listId].owner == address(0)) revert TodoListDoesNotExist();
        _;
    }
    
    function createTodoList() external {
        uint256 counter = userTodoListCounter[msg.sender];
        userTodoLists[msg.sender][counter] = TodoList({
            owner: msg.sender,
            todos: new Todo[](0)
        });
        userTodoListCounter[msg.sender]++;
        emit TodoListCreated(msg.sender, counter);
    }
    
    function createTodo(uint256 listId, string memory content) 
        external 
        listExists(msg.sender, listId)
        onlyListOwner(msg.sender, listId)
    {
        TodoList storage todoList = userTodoLists[msg.sender][listId];
        todoList.todos.push(Todo({
            content: content,
            completed: false
        }));
        emit TodoAdded(msg.sender, listId, todoList.todos.length - 1);
    }
    
    function completeTodo(uint256 listId, uint256 todoId) 
        external 
        listExists(msg.sender, listId)
        onlyListOwner(msg.sender, listId)
    {
        TodoList storage todoList = userTodoLists[msg.sender][listId];
        if (todoId >= todoList.todos.length) revert TodoDoesNotExist();
        if (todoList.todos[todoId].completed) revert TodoAlreadyCompleted();
        
        todoList.todos[todoId].completed = true;
        emit TodoCompleted(msg.sender, listId, todoId);
    }
    
    function getTodoListCounter(address user) external view returns (uint256) {
        return userTodoListCounter[user];
    }
    
    function hasTodoList(address user, uint256 listId) external view returns (bool) {
        return userTodoLists[user][listId].owner != address(0);
    }
    
    function getTodoList(address user, uint256 listId) 
        external 
        view 
        listExists(user, listId)
        returns (address, uint256) 
    {
        TodoList storage todoList = userTodoLists[user][listId];
        return (todoList.owner, todoList.todos.length);
    }
    
    function getTodo(address user, uint256 listId, uint256 todoId) 
        external 
        view 
        listExists(user, listId)
        returns (string memory, bool) 
    {
        TodoList storage todoList = userTodoLists[user][listId];
        if (todoId >= todoList.todos.length) revert TodoDoesNotExist();
        Todo memory todo = todoList.todos[todoId];
        return (todo.content, todo.completed);
    }
}`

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
  const [intent, setIntent] = useState<string>("This is an advanced todo list contract for Ethereum. Please check for security, correctness, and gas optimizations.")
  const [filename, setFilename] = useState<string>("AdvancedTodoList.sol")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<AuditResponse | null>(null)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const disabled = useMemo(() => loading || !contractText.trim() || !intent.trim(), [loading, contractText, intent])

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
          language: "solidity",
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
    setIntent("This is an advanced todo list contract for Ethereum. Please check for security, correctness, and gas optimizations.")
    setResult(null)
    setError(null)
    setFilename("contract.sol")
    if (fileInputRef.current) fileInputRef.current.value = ""
  }, [])

  return (
    <div className="grid gap-6 p-4 sm:p-6 lg:p-8 max-w-screen-xl mx-auto font-sans text-foreground">
      <header className="text-center mb-4">
        <h1 className="text-4xl sm:text-5xl text-foreground tracking-tight font-semibold">
          Solidity Smart Contract Auditor
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Audit your Solidity smart contracts using AI. Paste your code or upload a file to get a comprehensive security analysis and a revised version of your contract.
        </p>
      </header>

      <section className="rounded-lg border border-border bg-card/50 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2 px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                mode === "paste" 
                  ? "bg-primary text-primary-foreground shadow-xs" 
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
              onClick={() => setMode("paste")}
              aria-pressed={mode === "paste"}
            >
              Paste
            </button>
            <button
              type="button"
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                mode === "upload" 
                  ? "bg-primary text-primary-foreground shadow-xs" 
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
              onClick={() => setMode("upload")}
              aria-pressed={mode === "upload"}
            >
              Upload
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              className="rounded-md bg-secondary px-3 py-1.5 text-sm text-secondary-foreground hover:bg-secondary/80 transition-colors"
              onClick={() => setContractText(samplePlaceholder)}
              aria-label="Insert example contract"
            >
              Load Example
            </button>
            <button
              type="button"
              className="rounded-md bg-muted px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={handleClear}
            >
              Clear
            </button>
            <button
              type="button"
              className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              onClick={handleTest}
              disabled={disabled}
            >
              {loading ? "Auditing…" : "Audit Contract"}
            </button>
          </div>
        </div>

        <div className="border-t border-border px-4 py-4">
          {mode === "upload" ? (
            <div className="grid gap-4">
              <div>
                <label htmlFor="contractFile" className="text-sm text-muted-foreground mb-2 block">
                  Upload Solidity file (.sol)
                </label>
                <input
                  id="contractFile"
                  ref={fileInputRef}
                  type="file"
                  accept=".sol,.txt"
                  onChange={onFileChange}
                  className="block w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 transition-colors"
                />
                <p className="text-xs text-muted-foreground mt-2">Selected: {filename || "—"}</p>
              </div>
              <div>
                <label htmlFor="intent-upload" className="text-sm text-muted-foreground mb-2 block">
                  Contract Intent (Describe what the contract should do)
                </label>
                <textarea
                  id="intent-upload"
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  rows={3}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
                  placeholder="e.g., 'A simple escrow contract that holds funds...'"
                />
              </div>
              <textarea
                value={contractText}
                onChange={(e) => setContractText(e.target.value)}
                rows={14}
                className="mt-2 h-64 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
                placeholder="File preview or edits appear here…"
                aria-label="Contract content"
              />
            </div>
          ) : (
            <div className="grid gap-4">
              <div>
                <label htmlFor="contractText" className="text-sm text-muted-foreground mb-2 block">
                  Paste your Solidity smart contract
                </label>
                <textarea
                  id="contractText"
                  value={contractText}
                  onChange={(e) => setContractText(e.target.value)}
                  rows={16}
                  className="h-72 w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
                  placeholder={samplePlaceholder}
                  aria-label="Smart contract source code"
                />
              </div>
              <div>
                <label htmlFor="intent-paste" className="text-sm text-muted-foreground mb-2 block">
                  Contract Intent (Describe what the contract should do)
                </label>
                <textarea
                  id="intent-paste"
                  value={intent}
                  onChange={(e) => setIntent(e.target.value)}
                  rows={3}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
                  placeholder="e.g., 'A simple escrow contract that holds funds...'"
                />
              </div>
              <div className="grid max-w-sm gap-1">
                <label htmlFor="filename" className="text-sm text-muted-foreground">
                  Output filename
                </label>
                <input
                  id="filename"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  className="rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors"
                  placeholder="contract.sol"
                />
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="border-t border-border px-4 py-3">
            <div
              role="alert"
              className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
            >
              {error}
            </div>
          </div>
        )}
      </section>

      {result && (
        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-lg border border-border bg-card/50 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <h2 className="text-base font-medium text-card-foreground">Audit Report</h2>
              <button
                className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground shadow-xs hover:bg-primary/90 transition-colors"
                onClick={() => downloadTextFile("audit-report.md", result.auditReport, "text/markdown")}
              >
                Download .md
              </button>
            </div>
            <div className="border-t border-border p-4">
              <pre className="overflow-auto whitespace-pre-wrap rounded-md bg-background p-3 text-sm text-card-foreground">
                {result.auditReport}
              </pre>
            </div>
          </article>

          <article className="rounded-lg border border-border bg-card/50 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <h2 className="text-base font-medium text-card-foreground">Revised Smart Contract</h2>
              <button
                className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground shadow-xs hover:bg-primary/90 transition-colors"
                onClick={() =>
                  downloadTextFile(
                    filename.replace(/\.md$/, "").replace(/\.\w+$/, "") + ".sol",
                    result.revisedContract,
                    "text/plain"
                  )
                }
              >
                Download .sol
              </button>
            </div>
            <div className="border-t border-border p-4">
              <CodeBlock code={result.revisedContract} language="solidity" />
            </div>
          </article>
        </section>
      )}
    </div>
  )
}

export default App