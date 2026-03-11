import React from "react";
import { WorldClockForm } from "./components/WorldClockForm";
import { WorldClockList, type ClockItem } from "./components/WorldClockList";

type SortMode = "created_desc" | "name_asc" | "name_desc";

type ClockItemEx = ClockItem & {
  createdAt: number;
  nameKey: string;
};

type State = {
  clocks: ClockItemEx[];
  sortMode: SortMode;
};

const STORAGE_KEY = "world_watches_v1";

export class App extends React.Component<Record<string, never>, State> {
  state: State = {
    clocks: [
      { id: 1, name: "Moscow", offset: 3, createdAt: Date.now() - 2000, nameKey: "moscow" },
      { id: 2, name: "London", offset: 0, createdAt: Date.now() - 1000, nameKey: "london" },
    ],
    sortMode: "created_desc",
  };

  componentDidMount(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw) as Omit<ClockItemEx, "nameKey">[];

      if (!Array.isArray(parsed)) return;

      const hydrated: ClockItemEx[] = parsed
        .filter((x) => x && typeof x.id === "number" && typeof x.name === "string" && typeof x.offset === "number")
        .map((x) => ({
          ...x,
          createdAt: typeof x.createdAt === "number" ? x.createdAt : Date.now(),
          nameKey: this.normalizeName(x.name),
        }));

      this.setState({ clocks: hydrated });
    } catch {
        console.log("Error")
    }
  }

  componentDidUpdate(_: Readonly<Record<string, never>>, prevState: Readonly<State>): void {
    if (prevState.clocks !== this.state.clocks) {
      const toStore = this.state.clocks.map(({ nameKey, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    }
  }

  private normalizeName = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

  private sortClocks = (items: ClockItemEx[], sortMode: SortMode): ClockItemEx[] => {
    const arr = [...items];

    if (sortMode === "created_desc") {
      arr.sort((a, b) => b.createdAt - a.createdAt);
      return arr;
    }

    if (sortMode === "name_asc") {
      arr.sort((a, b) => a.name.localeCompare(b.name, "ru", { sensitivity: "base" }));
      return arr;
    }

    if (sortMode === "name_desc") {
      arr.sort((a, b) => b.name.localeCompare(a.name, "ru", { sensitivity: "base" }));
      return arr;
    }

    return arr;
  };

  private addClock = (name: string, offset: number): string | null => {
    const nameKey = this.normalizeName(name);

    const exists = this.state.clocks.some((c) => c.nameKey === nameKey);
    if (exists) {
      return "Город с таким названием уже добавлен (проверьте регистр/пробелы).";
    }

    const newClock: ClockItemEx = {
      id: Date.now(),
      name: name.trim().replace(/\s+/g, " "),
      offset,
      createdAt: Date.now(),
      nameKey,
    };

    this.setState((prev) => ({
      clocks: this.sortClocks([newClock, ...prev.clocks], prev.sortMode),
    }));

    return null;
  };

  private removeClock = (id: number) => {
    this.setState((prev) => ({
      clocks: prev.clocks.filter((c) => c.id !== id),
    }));
  };

  private handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const sortMode = e.target.value as SortMode;
    this.setState((prev) => ({
      sortMode,
      clocks: this.sortClocks(prev.clocks, sortMode),
    }));
  };

  private clearAll = () => {
    this.setState({ clocks: [] });
  };

  render() {
    const listItems: ClockItem[] = this.state.clocks.map(({ createdAt, nameKey, ...rest }) => rest);

    return (
      <div className="container">
        <header className="header">
          <h1 className="h1">World Watches</h1>
          <p className="subtitle">
            Class Components + Lifecycle cleanup. Сохранение в localStorage, сортировка, уникальные города.
          </p>
        </header>

        <WorldClockForm onAdd={this.addClock} />

        <div className="toolbar">
          <div className="toolbarGroup">
            <span className="toolbarLabel">Сортировка:</span>
            <select className="select" value={this.state.sortMode} onChange={this.handleSortChange}>
              <option value="created_desc">Сначала новые</option>
              <option value="name_asc">По имени A→Z</option>
              <option value="name_desc">По имени Z→A</option>
            </select>
          </div>

          <button className="button danger" type="button" onClick={this.clearAll}>
            Очистить список
          </button>
        </div>

        <WorldClockList items={listItems} onRemove={this.removeClock} />
      </div>
    );
  }
}