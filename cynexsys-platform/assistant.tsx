"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createClient, type Session } from "@supabase/supabase-js";
import { button, Field, input, Result } from "@/components/project-demos/workflows";
import { databaseKey, databaseUrl } from "./assistant-config";
import { download } from "./engine";

type Team = { id: string; name: string; owner_id: string };
type Invitation = { code: string; email: string; expires_at: string };
type Turn = { role: "user" | "assistant"; content: string };

export default function Assistant() {
  const db = useMemo(() => databaseKey ? createClient(databaseUrl, databaseKey) : null, []);
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [team, setTeam] = useState<Team | null>(null);
  const [invites, setInvites] = useState<Invitation[]>([]);
  const [message, setMessage] = useState("");
  const [lookupError, setLookupError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [gatewayKey, setGatewayKey] = useState("");
  const [context, setContext] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const userId = session?.user.id;

  useEffect(() => {
    if (!db) return;
    const { data: { subscription } } = db.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      setReady(true);
    });
    return () => subscription.unsubscribe();
  }, [db]);

  async function getWorkspace() {
    if (!db || !userId) return;
    const result = await db.from("assistant_teams").select("id,name,owner_id").maybeSingle();
    if (result.error) {
      setLookupError(true);
      setMessage(result.error.message);
      return;
    }
    setLookupError(false);
    setTeam(result.data);
    if (result.data?.owner_id === userId) {
      const next = await db.from("assistant_invites").select("code,email,expires_at").gt("expires_at",new Date().toISOString());
      setInvites(next.data ?? []);
      if (next.error) setMessage(next.error.message);
    } else setInvites([]);
  }

  useEffect(() => {
    setTeam(null);
    setInvites([]);
    setTurns([]);
    setContext("");
    setGatewayKey("");
    setLookupError(false);
    if (userId) void getWorkspace();
    // Refresh when the signed-in identity changes. Token rotation preserves the workspace.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, db]);

  async function auth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const create = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "create";
    setBusy(true);
    try {
      const result = create
        ? await db.auth.signUp({ email, password, options: { emailRedirectTo: "https://cynexsys.vercel.app/assistant" } })
        : await db.auth.signInWithPassword({ email, password });
      setMessage(result.error?.message ?? (create && !result.data.session ? "Check your email to confirm the account, then sign in." : ""));
    } finally { setBusy(false); }
  }

  async function workspace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) return;
    const data = new FormData(event.currentTarget);
    const mode = String(data.get("mode"));
    const value = String(data.get("value")).trim();
    if (!value) return;
    setBusy(true);
    setMessage("");
    try {
      const result = mode === "invite" ? await db.rpc("invite_assistant_seat", { invitee_email:value })
        : mode === "join" ? await db.rpc("accept_assistant_seat", { invite_code:value })
        : await db.rpc("create_assistant_team", { team_name:value });
      if (result.error) setMessage(result.error.message);
      else await getWorkspace();
    } finally { setBusy(false); }
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session || busy) return;
    const form = event.currentTarget;
    const prompt = String(new FormData(form).get("prompt")).trim();
    if (!prompt) return;
    setBusy(true);
    setMessage("");
    const request: Turn[] = [...turns.slice(-6), { role:"user", content:prompt }];
    try {
      const response = await fetch("/api/assistant", {
        method:"POST",
        headers: { Authorization:`Bearer ${session.access_token}`, "x-ai-gateway-key":gatewayKey.trim(), "Content-Type":"application/json" },
        body: JSON.stringify({ messages:request, context }),
      });
      const data = await response.json();
      if (!response.ok) { setMessage(data.error ?? "Could not send this message."); return; }
      setTurns([...turns, { role:"user", content:prompt }, { role:"assistant", content:data.text }]);
      form.reset();
    } catch { setMessage("Connection failed. Your message is still in the form."); }
    finally { setBusy(false); }
  }

  if (!db) return <Result>Account configuration is unavailable.</Result>;
  if (!ready) return <p>Loading account…</p>;
  return <div className="grid gap-6">
    {message && <Result>{message}</Result>}
    {!session ? <form onSubmit={auth} className="grid max-w-lg gap-3">
      <Field label="Email"><input className={input} type="email" name="email" autoComplete="email" required /></Field>
      <Field label="Password"><input className={input} type="password" name="password" minLength={8} required /></Field>
      <div className="flex flex-wrap gap-3"><button className={button} disabled={busy}>Sign in</button><button className={button} value="create" disabled={busy}>Create account</button></div>
    </form> : <>
      <div className="flex flex-wrap items-center justify-between gap-3"><p>{team?.name ?? session.user.email}</p><button className={button} disabled={busy} onClick={() => { setMessage(""); void db.auth.signOut(); }}>Sign out</button></div>
      {lookupError ? <button className={button} onClick={() => void getWorkspace()}>Retry workspace lookup</button> : !team ? <div className="grid gap-4 sm:grid-cols-2">
        <form onSubmit={workspace} className="grid gap-3"><input type="hidden" name="mode" value="create" /><Field label="New workspace name"><input className={input} name="value" maxLength={100} required /></Field><button className={button} disabled={busy}>Create workspace</button></form>
        <form onSubmit={workspace} className="grid gap-3"><input type="hidden" name="mode" value="join" /><Field label="Workspace invitation code"><input className={input} name="value" maxLength={36} required /></Field><button className={button} disabled={busy}>Accept seat</button></form>
      </div> : <>
        {team.owner_id === userId && <details className="rounded-lg border border-[color:var(--line)] p-4">
          <summary className="font-semibold">Manage workspace invitations</summary>
          <p className="my-3">Each workspace includes up to five seats. Invitation codes expire after seven days and match the invited email.</p>
          <form onSubmit={workspace} className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end"><input type="hidden" name="mode" value="invite" /><Field label="Invite email"><input className={input} type="email" name="value" required /></Field><button className={button} disabled={busy}>Reserve seat</button></form>
          <ul className="mt-3 grid gap-3">{invites.map(invite => <li key={invite.code} className="grid gap-1"><strong>{invite.email}</strong><code className="break-all">{invite.code}</code>
            <button className="w-fit text-cyan-400" onClick={async () => { const result = await db.from("assistant_invites").delete().eq("code",invite.code); if (result.error) setMessage(result.error.message); else await getWorkspace(); }}>Revoke invitation</button>
          </li>)}</ul>
        </details>}
        <Field label="Vercel AI Gateway key"><input type="password" autoComplete="off" className={input} value={gatewayKey} onChange={event => setGatewayKey(event.target.value)} /></Field>
        <p className="text-sm text-[color:var(--muted)]">The key stays in memory for this page session and authorizes model calls billed to your Gateway account. Messages and attached text are sent to the model provider.</p>
        <Field label="Reference text (optional)"><textarea className={input} rows={4} maxLength={12000} value={context} onChange={event => setContext(event.target.value)} /></Field>
        {turns.length > 0 && <ol aria-live="polite" className="grid gap-3">{turns.map((turn,index) => <li className="rounded-xl border border-[color:var(--line)] p-4" key={index}><strong>{turn.role === "user" ? "You" : "Cynexsys Assistant"}</strong><p className="mt-2 whitespace-pre-wrap break-words">{turn.content}</p></li>)}</ol>}
        <form onSubmit={send} className="grid gap-3">
          <Field label="Message"><textarea className={input} name="prompt" rows={3} required maxLength={6000} /></Field>
          <div className="flex flex-wrap gap-3"><button className={button} disabled={busy || !gatewayKey.trim()}>{busy ? "Sending…" : "Send"}</button>
            <button type="button" className={button} disabled={busy || !turns.length} onClick={() => download("cynexsys-chat.txt",turns.map(turn => `${turn.role}: ${turn.content}`).join("\n\n"))}>Export chat</button>
            <button type="button" className={button} disabled={busy || !turns.length} onClick={() => setTurns([])}>Clear chat</button>
          </div>
        </form>
      </>}
    </>}
  </div>;
}
