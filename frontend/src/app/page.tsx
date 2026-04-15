"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [backendStatus, setBackendStatus] = useState("Checking backend...");
  const [command, setCommand] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch("http://localhost:8080/health");
        const data = await res.json();
        setBackendStatus(data.message || "Backend connected");
      } catch {
        setBackendStatus("Could not connect to backend");
      }
    };

    checkBackend();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">
              CLEO
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">
              Run your service business from one message
            </h1>
            <p className="mt-3 max-w-2xl text-zinc-400">
              Fix schedules, handle cancellations, and keep everyone updated.
            </p>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <p className="mb-4 text-sm text-zinc-400">What needs doing?</p>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
              <textarea
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="Example: Sarah has cancelled next Tuesday. Rebuild the day and draft messages for affected clients."
                className="min-h-[140px] w-full resize-none bg-transparent text-base text-white outline-none placeholder:text-zinc-500"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:opacity-90">
                Run command
              </button>
              <button className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800">
                Clear
              </button>
            </div>

            <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
              <p className="text-sm text-zinc-400">Example commands</p>
              <div className="mt-3 space-y-2 text-sm text-zinc-200">
                <p>“Sarah cancelled Tuesday.”</p>
                <p>“Kelly is off tomorrow.”</p>
                <p>“Can we fit a 3 hour clean on Friday afternoon?”</p>
                <p>“Send the updated schedule to the team.”</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <p className="text-sm text-zinc-400">Backend status</p>
              <p className="mt-3 text-lg font-medium">{backendStatus}</p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <p className="text-sm text-zinc-400">Today</p>
              <div className="mt-4 space-y-3 text-sm text-zinc-200">
                <div className="flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3">
                  <span>Jobs</span>
                  <span>12</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3">
                  <span>Staff out</span>
                  <span>1</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3">
                  <span>Conflicts</span>
                  <span>0</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <p className="text-sm text-zinc-400">CLEO note</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                I’ll help you handle schedule changes, staffing issues, and
                client updates from one place.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}