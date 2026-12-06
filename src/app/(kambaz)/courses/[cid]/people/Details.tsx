"use client";
import { useEffect, useState } from "react";
import { FaUserCircle, FaCheck } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/AccountContext";

export default function PeopleDetails({
  uid,
  onClose,
  fetchUsers,
}: {
  uid: string | null;
  onClose: () => void;
  fetchUsers?: () => void;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!uid) return;
    let active = true;
    client
      .findUserById(uid)
      .then((fetched: User) => {
        if (!active) return;
        setUser(fetched);
        setName(`${fetched.firstName ?? ""} ${fetched.lastName ?? ""}`.trim());
        setEmail(fetched.email ?? "");
        setRole(fetched.role ?? "STUDENT");
        setEditing(false);
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, [uid]);

  if (!uid || !user) return null;

  const saveUser = async () => {
    const parts = name.trim().split(/\s+/);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");
    const updatedUser = {
      ...user,
      firstName,
      lastName,
      email,
      role,
    };
    const saved = await client.updateUser(updatedUser);
    setUser(saved || updatedUser);
    setEditing(false);
    fetchUsers?.();
    onClose();
  };

  const deleteUser = async (userId: string) => {
    await client.deleteUser(userId);
    fetchUsers?.();
    onClose();
  };

  return (
    <div
      id="wd-people-details"
      className="wd-people-details fixed top-0 right-0 bottom-0 z-50 w-80 overflow-y-auto bg-white p-5 shadow-2xl border-l border-neutral-200"
    >
      <button
        type="button"
        onClick={onClose}
        className="wd-close-details float-right text-2xl text-neutral-600 hover:text-neutral-900"
        aria-label="Close"
      >
        <IoCloseSharp />
      </button>

      <div className="mt-4 text-center">
        <FaUserCircle className="mx-auto text-7xl text-neutral-400" />
      </div>

      <hr className="my-4" />

      <div className="mb-3 flex items-center justify-between text-xl font-semibold text-red-600">
        {!editing ? (
          <>
            <div
              className="wd-name cursor-pointer"
              onClick={() => setEditing(true)}
            >
              {user.firstName} {user.lastName}
            </div>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="wd-edit text-base text-neutral-600 hover:text-neutral-900"
              aria-label="Edit user"
            >
              <FaPencil />
            </button>
          </>
        ) : (
          <div className="flex w-full items-center gap-2">
            <input
              className="wd-edit-name w-full rounded border border-neutral-300 px-2 py-1 text-sm text-neutral-900"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveUser();
              }}
            />
            <button
              type="button"
              onClick={saveUser}
              className="wd-save text-green-600 hover:text-green-800"
              aria-label="Save user"
            >
              <FaCheck />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-2 text-sm">
        <div>
          <b>Role:</b>{" "}
          {!editing ? (
            <span className="wd-roles">{user.role}</span>
          ) : (
            <select
              className="wd-edit-role ml-1 rounded border border-neutral-300 px-2 py-0.5 text-sm"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="STUDENT">STUDENT</option>
              <option value="TA">TA</option>
              <option value="FACULTY">FACULTY</option>
              <option value="ADMIN">ADMIN</option>
              <option value="USER">USER</option>
            </select>
          )}
        </div>
        <div>
          <b>Email:</b>{" "}
          {!editing ? (
            <span className="wd-email">{user.email}</span>
          ) : (
            <input
              type="email"
              className="wd-edit-email mt-1 w-full rounded border border-neutral-300 px-2 py-1 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}
        </div>
        <div>
          <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
        </div>
        <div>
          <b>Section:</b> <span className="wd-section">{user.section}</span>
        </div>
        <div>
          <b>Total Activity:</b>{" "}
          <span className="wd-total-activity">{user.totalActivity}</span>
        </div>
      </div>

      <hr className="my-4" />

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="wd-cancel rounded bg-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-300"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => deleteUser(user._id)}
          className="wd-delete rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
