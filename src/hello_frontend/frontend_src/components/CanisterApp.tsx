"use client";

import { useState, useEffect } from "react";
import { Actor, HttpAgent } from "@dfinity/agent";
import { idlFactory } from "../../../declarations/hello_backend/hello_backend.did.js";

const canisterId =
  process.env.NEXT_PUBLIC_CANISTER_ID_HELLO_BACKEND || "uxrrr-q7777-77774-qaaaq-cai";

const agent = new HttpAgent({ host: "http://localhost:4943" });
// 仅在本地开发时使用 fetchRootKey
if (process.env.NEXT_PUBLIC_MY_ENV !== "production") {
  console.log("local env, fetchrootkey");
  agent.fetchRootKey().catch((err) => {
    console.warn("Unable to fetch root key, continuing anyway", err);
  });
}

const actor = Actor.createActor(idlFactory, { agent, canisterId });

export default function CanisterApp() {
  const [name, setName] = useState("");
  const [currentName, setCurrentName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchName = async () => {
    setLoading(true);
    try {
      const result = (await actor.get_my_name()) as [string | null];
      console.log(JSON.stringify(result));
      setCurrentName(result[0] ?? null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveName = async () => {
    setLoading(true);
    try {
      await actor.set_name(name);
      await fetchName();
      setName("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchName();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Hello Canister Demo</h1>
      <p>
        Current Name: <strong>{currentName || "Not set"}</strong>
      </p>
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      />
      <button onClick={saveName} disabled={loading}>
        Save
      </button>
      {loading && <p>Loading...</p>}
    </div>
  );
}
