import { useEffect, useState } from "react";
import { Alert, AppState, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { db } from "./database";

const categories = ["Food", "Transport", "Housing", "Other"];
const money = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });
const columns = "id,description,amount,category,spent_on";
type Expense = { id: string; description: string; amount: number; category: string; spent_on: string };
const dateToday = () => new Date().toLocaleDateString("sv-SE");
const blank = () => ({ description: "", amount: "", category: "Food", spent_on: dateToday() });

function Button({ label, onPress, disabled = false }: { label: string; onPress: () => void; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={[styles.button, disabled && { opacity: 0.45 }]}><Text style={styles.buttonText}>{label}</Text></Pressable>;
}

function Ledger({ userId }: { userId: string }) {
  const [rows, setRows] = useState<Expense[]>([]);
  const [draft, setDraft] = useState(blank);
  const [editing, setEditing] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function refresh(signal?: AbortSignal) {
    setLoading(true);
    setMessage("");
    const all: Expense[] = [];
    for (let offset = 0; !signal?.aborted; offset += 500) {
      const query = db.from("spendox_expenses").select(columns).eq("user_id", userId)
        .order("spent_on", { ascending: false }).order("id").range(offset, offset + 499);
      const { data, error } = await (signal ? query.abortSignal(signal) : query);
      if (signal?.aborted) return;
      if (error) {
        setMessage(error.message);
        break;
      }
      all.push(...data);
      if (data.length < 500) {
        setRows(all);
        break;
      }
    }
    if (!signal?.aborted) setLoading(false);
  }

  useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    return () => controller.abort();
  }, [userId]);

  function reset() {
    setDraft(blank());
    setEditing(undefined);
  }

  async function save() {
    const amount = Number(draft.amount);
    const parsed = new Date(draft.spent_on + "T00:00:00Z");
    if (!draft.description.trim() || !/^\d+(?:\.\d{1,2})?$/.test(draft.amount.trim()) ||
      amount < 0.01 || amount > 1e9 || !/^\d{4}-\d{2}-\d{2}$/.test(draft.spent_on) ||
      !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== draft.spent_on) {
      setMessage("Enter a description, a valid BDT amount, and a date in YYYY-MM-DD format.");
      return;
    }
    setBusy(true);
    setMessage("");
    const value = { ...draft, description: draft.description.trim(), amount };
    const table = db.from("spendox_expenses");
    const query = editing ? table.update(value).eq("user_id", userId).eq("id", editing) : table.insert({ ...value, user_id: userId });
    const { error } = await query.select("id").single();
    if (error) setMessage(error.message);
    else {
      reset();
      await refresh();
    }
    setBusy(false);
  }

  function remove(row: Expense) {
    Alert.alert("Delete expense?", row.description, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: async () => {
        setBusy(true);
        const { error } = await db.from("spendox_expenses").delete().eq("user_id", userId).eq("id", row.id);
        if (error) setMessage(error.message);
        else {
          if (editing === row.id) reset();
          await refresh();
        }
        setBusy(false);
      } },
    ]);
  }

  const total = (category?: string) => money.format(rows.reduce((sum, row) =>
    sum + (category && category !== row.category ? 0 : Math.round(row.amount * 100)), 0) / 100);

  return <FlatList data={rows} refreshing={loading} onRefresh={busy ? undefined : () => void refresh()} keyboardShouldPersistTaps="handled"
    contentContainerStyle={styles.content} keyExtractor={row => row.id}
    ListHeaderComponent={<>
      <View style={styles.panel}>
        <Text style={styles.muted}>Total spending</Text>
        <Text style={styles.total}>{total()}</Text>
        <View style={styles.wrap}>{categories.map(category => <Text style={styles.muted} key={category}>{category}  {total(category)}</Text>)}</View>
      </View>
      <View style={styles.panel}>
        <Text style={styles.heading}>{editing ? "Edit expense" : "New expense"}</Text>
        <TextInput accessibilityLabel="Description" placeholder="Description" maxLength={80} value={draft.description} onChangeText={description => setDraft({ ...draft, description })} style={styles.input} placeholderTextColor="#9da9bd" />
        <TextInput accessibilityLabel="Amount in BDT" placeholder="Amount (BDT)" keyboardType="decimal-pad" value={draft.amount} onChangeText={amount => setDraft({ ...draft, amount: amount.replace(",", ".") })} style={styles.input} placeholderTextColor="#9da9bd" />
        <TextInput accessibilityLabel="Date in YYYY-MM-DD format" placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" value={draft.spent_on} onChangeText={spent_on => setDraft({ ...draft, spent_on })} style={styles.input} placeholderTextColor="#9da9bd" />
        <View style={styles.wrap}>{categories.map(category => <Pressable key={category} accessibilityRole="button" accessibilityState={{ selected: draft.category === category }} onPress={() => setDraft({ ...draft, category })} style={[styles.chip, draft.category === category && styles.selected]}><Text style={styles.body}>{category}</Text></Pressable>)}</View>
        <View style={styles.wrap}><Button label={editing ? "Save changes" : "Add expense"} disabled={busy || loading} onPress={() => void save()} />
          {editing && <Button label="Cancel" disabled={busy} onPress={reset} />}
        </View>
        {!!message && <Text accessibilityRole="alert" style={styles.muted}>{message}</Text>}
      </View>
      <Text style={styles.heading}>Transactions</Text>
    </>}
    ListEmptyComponent={!loading && !message ? <Text style={styles.muted}>Your expenses will appear here.</Text> : null}
    renderItem={({ item }) => <View style={styles.panel}>
      <Text style={styles.heading}>{item.description} · {money.format(item.amount)}</Text>
      <Text style={styles.muted}>{item.spent_on} · {item.category}</Text>
      <View style={styles.wrap}><Button label="Edit" disabled={busy || loading} onPress={() => {
        setEditing(item.id);
        setDraft({ description: item.description, amount: String(item.amount), category: item.category, spent_on: item.spent_on });
      }} /><Button label="Delete" disabled={busy || loading} onPress={() => remove(item)} /></View>
    </View>} />;
}

function Screen() {
  const [userId, setUserId] = useState<string | null>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const { data: { subscription } } = db.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    const updateRefresh = (state: string) => {
      if (state === "active") void db.auth.startAutoRefresh();
      else void db.auth.stopAutoRefresh();
    };
    updateRefresh(AppState.currentState);
    const listener = AppState.addEventListener("change", updateRefresh);
    return () => {
      subscription.unsubscribe();
      listener.remove();
      void db.auth.stopAutoRefresh();
    };
  }, []);

  async function auth(register: boolean) {
    if (!email.trim() || password.length < 8) {
      setMessage("Enter your email and a password of at least eight characters.");
      return;
    }
    setBusy(true);
    const credentials = { email: email.trim(), password };
    const result = register ? await db.auth.signUp({ ...credentials, options: {
      emailRedirectTo: "https://cynexsys.vercel.app/projects/spendox/workspace",
    } }) : await db.auth.signInWithPassword(credentials);
    setMessage(result.error?.message ?? (register && !result.data.session ? "Confirm your email, then sign in here." : ""));
    if (!result.error) setPassword("");
    setBusy(false);
  }

  return <SafeAreaView style={styles.screen}>
    <View style={styles.top}>
      <View style={styles.wrap}><Image source={require("./assets/icon.png")} style={{ width: 48, height: 48, borderRadius: 12 }} /><View><Text accessibilityRole="header" style={styles.title}>Spendo<Text style={styles.accent}>X</Text></Text><Text style={styles.muted}>Built by Cynexsys IT</Text></View></View>
      {userId && <Button label="Sign out" onPress={async () => {
        const { error } = await db.auth.signOut({ scope: "local" });
        setMessage(error?.message ?? "");
      }} />}
    </View>
    {userId === undefined ? <Text style={styles.content}>Loading account…</Text> : userId ? <Ledger key={userId} userId={userId} /> :
      <View style={[styles.content, styles.panel]}>
        <Text style={styles.heading}>Your expense tracker</Text>
        <TextInput accessibilityLabel="Email" placeholder="Email" style={styles.input} placeholderTextColor="#9da9bd" keyboardType="email-address" autoCapitalize="none" autoComplete="email" value={email} onChangeText={setEmail} />
        <TextInput accessibilityLabel="Password" placeholder="Password" style={styles.input} placeholderTextColor="#9da9bd" secureTextEntry value={password} onChangeText={setPassword} />
        <View style={styles.wrap}><Button label="Sign in" disabled={busy} onPress={() => void auth(false)} /><Button label="Create account" disabled={busy} onPress={() => void auth(true)} /></View>
      </View>}
    {!!message && <Text accessibilityRole="alert" style={[styles.content, styles.muted]}>{message}</Text>}
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><Screen /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0b1220" },
  top: { padding: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  content: { padding: 16, gap: 12, color: "#f0f4ff" },
  panel: { backgroundColor: "#172339", padding: 16, marginBottom: 12, gap: 10, borderRadius: 18 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" },
  title: { fontSize: 32, fontWeight: "900", color: "#f0f4ff" },
  total: { fontSize: 28, fontWeight: "800", color: "#c7f544" },
  accent: { color: "#c7f544" },
  heading: { color: "#f0f4ff", fontSize: 17, fontWeight: "700" },
  body: { color: "#f0f4ff" },
  muted: { color: "#b8c5db" },
  input: { minHeight: 48, backgroundColor: "#0b1220", paddingHorizontal: 12, color: "#f0f4ff", borderRadius: 10, fontSize: 16 },
  button: { backgroundColor: "#c7f544", borderRadius: 10, minHeight: 44, paddingHorizontal: 14, justifyContent: "center" },
  buttonText: { color: "#111923", fontWeight: "800" },
  chip: { backgroundColor: "#26354e", borderRadius: 20, minHeight: 44, paddingHorizontal: 12, justifyContent: "center" },
  selected: { backgroundColor: "#425627", borderWidth: 1, borderColor: "#c7f544" },
});
