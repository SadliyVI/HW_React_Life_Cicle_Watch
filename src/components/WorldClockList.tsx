import React from "react";
import { WorldClock } from "./WorldClock";

export type ClockItem = {
    id: number;
    name: string;
    offset: number;
};

type Props = {
    items: ClockItem[];
    onRemove: (id: number) => void;
};

export class WorldClockList extends React.Component<Props> {
    render() {
        const { items, onRemove } = this.props;

        if (items.length === 0) {
            return <div className="empty">Пока нет часов. Добавьте город и временную зону.</div>;
        }

        return (
            <div className="grid">
                {items.map((item) => (
                    <WorldClock
                        key={item.id}
                        id={item.id}
                        name={item.name}
                        offset={item.offset}
                        onRemove={onRemove}
                    />
                ))}
            </div>
        );
    }
}