"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import * as accountClient from "../../../../account/client";
import { emptyUser, type User } from "../../../../account/AccountContext";
import PeopleTable from "../Table";

export default function CoursePeoplePage() {
  const { cid } = useParams();
  const courseId = String(cid);
  const [enrolled, setEnrolled] = useState<User[]>([]);
  const [draft, setDraft] = useState<User>(emptyUser);

  const loadRoster = async () => {
    setEnrolled(await client.findUsersForCourse(courseId));
  };

  useEffect(() => {
    loadRoster().catch(() => setEnrolled([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload per course
  }, [courseId]);

  const addPerson = async () => {
    if (!draft.firstName && !draft.lastName) return;
    const { _id, ...person } = draft;
    const username = `${draft.firstName}${draft.lastName}`.toLowerCase().replace(/\s+/g, "");
    const created = await accountClient.createUser({
      ...person,
      username: `${username || "user"}-${Date.now()}`,
    });
    await client.enrollIntoCourse(created._id, courseId);
    setDraft(emptyUser);
    await loadRoster();
  };

  const unenroll = async (userId: string) => {
    await client.unenrollFromCourse(userId, courseId);
    await loadRoster();
  };

  return (
    <div>
      <div id="wd-add-person" className="mb-3 flex flex-wrap items-center gap-2">
        <input
          id="wd-person-first-name"
          placeholder="First name"
          value={draft.firstName}
          onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        />
        <input
          id="wd-person-last-name"
          placeholder="Last name"
          value={draft.lastName}
          onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        />
        <select
          id="wd-person-role"
          value={draft.role}
          onChange={(e) => setDraft({ ...draft, role: e.target.value })}
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
        >
          <option value="STUDENT">Student</option>
          <option value="TA">TA</option>
          <option value="FACULTY">Faculty</option>
        </select>
        <button
          type="button"
          id="wd-add-person-click"
          onClick={addPerson}
          className="rounded bg-red-600 px-3 py-1 text-sm font-medium text-white"
        >
          + People
        </button>
      </div>
      <PeopleTable users={enrolled} fetchUsers={loadRoster} onUnenroll={unenroll} />
    </div>
  );
}
