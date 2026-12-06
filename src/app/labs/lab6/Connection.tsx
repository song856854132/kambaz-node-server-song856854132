"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState<client.Lab6Status | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkStatus = async () => {
    setError(null);
    try {
      const data = await client.getStatus();
      setStatus(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to reach /lab6/status");
    }
  };

  useEffect(() => {
    checkStatus();
  }, []);

  return (
    <section id="wd-lab6-connection" className="my-4 space-y-2">
      <h3 className="text-lg font-semibold">MongoDB Connection</h3>
      <p className="text-sm text-neutral-700">
        Server endpoint:{" "}
        <a
          id="wd-lab6-status-link"
          href={`${client.HTTP_SERVER}/lab6/status`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          {client.HTTP_SERVER}/lab6/status
        </a>
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          id="wd-lab6-check-status"
          onClick={checkStatus}
          className="rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          Check MongoDB Status
        </button>
        {status && (
          <span
            id="wd-lab6-connection-badge"
            className={`rounded px-2 py-0.5 text-xs font-semibold ${
              status.mongo
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {status.mongo ? `Connected (${status.database})` : "Not connected"}
          </span>
        )}
      </div>
      {error && (
        <div className="rounded bg-red-50 p-2 text-sm text-red-700">{error}</div>
      )}
      {status && (
        <pre
          id="wd-lab6-status-json"
          className="overflow-x-auto rounded border border-neutral-200 bg-neutral-50 p-3 text-xs"
        >
          {JSON.stringify(status, null, 2)}
        </pre>
      )}
    </section>
  );
}
