"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Users() {
  const [users, setUsers] = useState<client.Lab6User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [selectedUser, setSelectedUser] = useState<client.Lab6User | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async (nextRole = role, nextName = name) => {
    setError(null);
    try {
      setUsers(await client.findUsers({ role: nextRole, name: nextName }));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch users");
    }
  };

  useEffect(() => {
    loadUsers("", "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inspectUser = async (id: string) => {
    setError(null);
    try {
      setSelectedUser(await client.findUserById(id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load user details");
    }
  };

  return (
    <section id="wd-lab6-users" className="my-4 space-y-3">
      <h3 className="text-lg font-semibold">Users (MongoDB Queries)</h3>
      <div className="flex flex-wrap items-center gap-2">
        <input
          id="wd-lab6-user-name-filter"
          value={name}
          onChange={(e) => {
            const val = e.target.value;
            setName(val);
            loadUsers(role, val);
          }}
          placeholder="Search first or last name"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        />
        <select
          id="wd-lab6-user-role-filter"
          value={role}
          onChange={(e) => {
            const val = e.target.value;
            setRole(val);
            loadUsers(val, name);
          }}
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Student</option>
          <option value="TA">TA</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button
          type="button"
          onClick={() => {
            setRole("");
            setName("");
            loadUsers("", "");
          }}
          className="rounded border border-neutral-300 bg-white px-3 py-1 text-sm hover:bg-neutral-50"
        >
          Reset
        </button>
      </div>
      {error && (
        <div className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</div>
      )}
      <ul className="divide-y divide-neutral-200 rounded border border-neutral-200">
        {users.map((u) => (
          <li
            key={u._id}
            className="flex flex-wrap items-center justify-between gap-2 p-2 text-sm"
          >
            <div>
              <span className="font-medium">
                {u.firstName} {u.lastName}
              </span>{" "}
              <span className="text-xs text-neutral-500">
                (@{u.username}) — {u.role}
              </span>
            </div>
            <button
              type="button"
              onClick={() => inspectUser(u._id)}
              className="rounded bg-neutral-100 px-2 py-0.5 text-xs hover:bg-neutral-200"
            >
              Details
            </button>
          </li>
        ))}
        {users.length === 0 && (
          <li className="p-3 text-sm text-neutral-500">No users matched.</li>
        )}
      </ul>
      {selectedUser && (
        <pre className="overflow-x-auto rounded border border-neutral-200 bg-neutral-50 p-3 text-xs">
          {JSON.stringify(selectedUser, null, 2)}
        </pre>
      )}
    </section>
  );
}
