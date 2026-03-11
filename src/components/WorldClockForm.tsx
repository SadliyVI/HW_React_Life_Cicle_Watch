import React from "react";

type Props = {
    onAdd: (name: string, offset: number) => string | null;
};

type State = {
    name: string;
    offset: string;
    error: string | null;
};

export class WorldClockForm extends React.Component<Props, State> {
    state: State = {
        name: "",
        offset: "",
        error: null,
    };

    private handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ name: e.target.value, error: null });
    };

    private handleOffsetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ offset: e.target.value, error: null });
    };

    private validateLocal = (): { name: string; offset: number } | null => {
        const name = this.state.name.trim();
        const rawOffset = this.state.offset.trim();

        if (!name) {
            this.setState({ error: "Введите название города." });
            return null;
        }

        if (rawOffset === "") {
            this.setState({ error: "Введите временную зону (смещение от UTC)." });
            return null;
        }

        const offset = Number(rawOffset.replace(",", "."));
        if (Number.isNaN(offset)) {
            this.setState({ error: "Временная зона должна быть числом (например, -5 или 3.5)." });
            return null;
        }

        if (offset < -12 || offset > 14) {
            this.setState({ error: "Смещение UTC обычно в диапазоне от -12 до +14." });
            return null;
        }

        return { name, offset };
    };

    private handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const values = this.validateLocal();
        if (!values) return;

        const errorFromApp = this.props.onAdd(values.name, values.offset);
        if (errorFromApp) {
            this.setState({ error: errorFromApp });
            return;
        }

        this.setState({ name: "", offset: "", error: null });
    };

    render() {
        const { name, offset, error } = this.state;

        return (
            <form className="form" onSubmit={this.handleSubmit}>
                <div className="field">
                    <label className="label" htmlFor="cityName">Название</label>
                    <input
                        id="cityName"
                        className="input"
                        type="text"
                        value={name}
                        onChange={this.handleNameChange}
                        placeholder="Moscow"
                    />
                </div>

                <div className="field">
                    <label className="label" htmlFor="timezoneOffset">Временная зона (UTC)</label>
                    <input
                        id="timezoneOffset"
                        className="input"
                        type="number"
                        step="0.5"
                        value={offset}
                        onChange={this.handleOffsetChange}
                        placeholder="3"
                    />
                </div>

                <button className="button" type="submit">Добавить</button>

                {error && <div className="error">{error}</div>}
            </form>
        );
    }
}