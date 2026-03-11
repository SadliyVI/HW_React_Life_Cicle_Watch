import React from "react";

export type WorldClockProps = {
    id: number;
    name: string;
    offset: number;
    onRemove: (id: number) => void;
};

type State = {
    now: Date;
};

export class WorldClock extends React.Component<WorldClockProps, State> {
    state: State = { now: new Date() };

    private timerId: number | null = null;

    componentDidMount(): void {
        this.timerId = window.setInterval(() => {
            this.setState({ now: new Date() });
        }, 1000);
    }

    componentWillUnmount(): void {
        if (this.timerId !== null) window.clearInterval(this.timerId);
    }

    private getCityTime = (): Date => {
        const { now } = this.state;
        const { offset } = this.props;

        const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
        return new Date(utcMs + offset * 3600000);
    };

    private pad2 = (n: number) => String(n).padStart(2, "0");

    render() {
        const { id, name, offset, onRemove } = this.props;

        const cityTime = this.getCityTime();
        const hh = cityTime.getHours();
        const mm = cityTime.getMinutes();
        const ss = cityTime.getSeconds();

        const secondDeg = ss * 6;
        const minuteDeg = mm * 6 + ss * 0.1;
        const hourDeg = (hh % 12) * 30 + mm * 0.5;

        const timeString = `${this.pad2(hh)}:${this.pad2(mm)}:${this.pad2(ss)}`;

        const ticks = Array.from({ length: 60 }, (_, i) => {
            const deg = i * 6;
            const major = i % 5 === 0;
            return (
                <div
                    key={i}
                    className={`tick ${major ? "major" : "minor"}`}
                    style={{ transform: `rotate(${deg}deg)` }}
                />
            );
        });

        return (
            <div className="clockCard">
                <button
                    className="removeBtn"
                    type="button"
                    aria-label={`Удалить часы ${name}`}
                    onClick={() => onRemove(id)}
                    title="Удалить"
                >
                    ×
                </button>

                <div className="clockTitle">
                    <div className="cityName">{name}</div>
                    <div className="cityOffset">UTC{offset >= 0 ? `+${offset}` : offset}</div>
                </div>

                <div className="clockFace" aria-label={`Часы ${name}`}>
                    <div className="ticks">{ticks}</div>

                    <div className="num n12">12</div>
                    <div className="num n3">3</div>
                    <div className="num n6">6</div>
                    <div className="num n9">9</div>

                    <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }} />
                    <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }} />
                    <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }} />

                    <div className="pin" />
                </div>

                <div className="digital">{timeString}</div>
            </div>
        );
    }
}