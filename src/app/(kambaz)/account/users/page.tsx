"use client";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../client";
import type { User } from "../AccountContext";
import PeopleTable from "../../courses/[cid]/people/Table";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const fetchUsers = async () => {
    const allUsers = await client.findAllUsers();
    setUsers(allUsers);
  };

  useEffect(() => {
    fetchUsers().catch(() => setUsers([]));
  }, []);

  const filterUsersByRole = async (selectedRole: string) => {
    setRole(selectedRole);
    if (selectedRole) {
      const filtered = await client.findUsersByRole(selectedRole);
      setUsers(filtered);
    } else {
      await fetchUsers();
    }
  };

  const filterUsersByName = async (query: string) => {
    setName(query);
    if (query) {
      const filtered = await client.findUsersByPartialName(query);
      setUsers(filtered);
    } else {
      await fetchUsers();
    }
  };

  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      email: `email${users.length + 1}@neu.edu`,
      section: "S101",
      role: "STUDENT",
    });
    setUsers((prev) => [...prev, user]);
  };

  return (
    <div id="wd-users" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold">Users</h3>
        <button
          type="button"
          onClick={createUser}
          className="wd-add-people inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
        >
          <FaPlus /> People
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={name}
          onChange={(e) => filterUsersByName(e.target.value)}
          placeholder="Search people"
          className="wd-filter-by-name w-56 rounded border border-neutral-300 px-3 py-1.5 text-sm"
        />
        <select
          value={role}
          onChange={(e) => filterUsersByRole(e.target.value)}
          className="wd-select-role w-48 rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <PeopleTable users={users} fetchUsers={fetchUsers} />
    </div>
  );
}
