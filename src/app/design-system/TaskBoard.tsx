"use client";

import { useId, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { FiArrowDown, FiArrowUp, FiPlus } from "react-icons/fi";
import s from "./system.module.scss";

const initial = [
  { name: "Check keyboard navigation", status: "Review" },
  { name: "Design empty states", status: "Done" },
  { name: "Test mobile layout", status: "Open" },
];
const states = ["Ready", "Loading", "Empty", "Error"] as const;
type State = (typeof states)[number];

function Action(props: ComponentPropsWithoutRef<"button">) {
  return <button type="button" className={s.action} {...props} />;
}

export function TaskBoard({ compact = false }: { compact?: boolean }) {
  const [tasks, setTasks] = useState(initial);
  const [state, setState] = useState<State>("Ready");
  const [filter, setFilter] = useState("All");
  const [ascending, setAscending] = useState(true);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const id = useId();
  const modes = useRef<HTMLDivElement>(null);
  const ready = state === "Ready";
  const rows = tasks
    .filter(task => filter === "All" || task.status === filter)
    .sort((a,b) => a.name.localeCompare(b.name) * (ascending ? 1 : -1));

  return (
    <div className={s.board} data-reveal={compact ? "" : undefined}>
      {!compact && (
        <div ref={modes} className={s.states} role="group" aria-label="Simulate a table state">
          {states.map(mode => (
            <Action key={mode} aria-pressed={state === mode} onClick={() => setState(mode)}>
              {mode}
            </Action>
          ))}
        </div>
      )}
      <div className={s.toolbar}>
        <strong>Design tasks</strong>
        <label>Status
          <select value={filter} disabled={!ready} onChange={event => setFilter(event.target.value)}>
            {["All", "Open", "Review", "Done"].map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div role="status" className={s.feedback}>
        {state === "Loading" && "Loading tasks…"}
        {state === "Empty" && "No tasks yet. Switch to Ready to add your first task."}
        {state === "Error" && <>Couldn’t load tasks. <Action onClick={() => { setState("Ready"); modes.current?.querySelector("button")?.focus(); }}>Retry</Action></>}
        {ready && <span className={s.sr}>{rows.length} tasks shown</span>}
      </div>
      {ready && (
        <table aria-label="Design tasks">
          <thead><tr>
            <th scope="col" aria-sort={ascending ? "ascending" : "descending"}>
              <Action onClick={() => setAscending(!ascending)}>
                Task {ascending ? <FiArrowUp aria-hidden /> : <FiArrowDown aria-hidden />}
              </Action>
            </th>
            <th scope="col">Status</th>
          </tr></thead>
          <tbody>{rows.map(task => (
            <tr key={task.name}>
              <td>{task.name}</td>
              <td><span className={s.badge} data-status={task.status}>{task.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      )}
      {!compact && (
        <form onSubmit={event => {
          event.preventDefault();
          const title = name.trim();
          if (title.length < 3 || tasks.some(t => t.name.toLowerCase() === title.toLowerCase())) {
            setError(title.length < 3 ? "Use at least three characters." : "This task already exists.");
            event.currentTarget.querySelector("input")?.focus();
            return;
          }
          setTasks([...tasks, { name: title, status: "Open" }]);
          setFilter("All");
          setName("");
          setError("");
        }}>
          <label htmlFor={id}>New task</label>
          <div className={s.fields}>
            <input id={id} value={name} maxLength={60} disabled={!ready}
              aria-invalid={!!error} aria-describedby={id + "-error"}
              placeholder="e.g. Review contrast" onChange={event => {setName(event.target.value); setError("");}} />
            <Action type="submit" disabled={!ready}><FiPlus aria-hidden /> Add task</Action>
          </div>
          <div className={s.error} role="alert" id={id + "-error"}>{error}</div>
        </form>
      )}
    </div>
  );
}
