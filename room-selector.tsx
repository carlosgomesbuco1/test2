"use client";

import { ROOM_TYPES, type RoomType } from "@/lib/pricing-config";
import { Bath, Sofa, Trees } from "lucide-react";

const iconMap = {
  bath: Bath,
  sofa: Sofa,
  trees: Trees,
};

interface RoomSelectorProps {
  onSelect: (roomType: RoomType) => void;
}

export function RoomSelector({ onSelect }: RoomSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">
          Welchen Bereich möchten Sie fliesen lassen?
        </h2>
        <p className="text-muted-foreground">
          Wählen Sie einen Bereich aus, um mit der Kalkulation zu beginnen.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.values(ROOM_TYPES).map((room) => {
          const Icon = iconMap[room.icon as keyof typeof iconMap];
          return (
            <button
              key={room.id}
              onClick={() => onSelect(room.id as RoomType)}
              className="group flex flex-col items-center gap-4 p-8 bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 cursor-pointer"
            >
              <div className="p-4 bg-secondary group-hover:bg-primary/10 transition-colors">
                <Icon className="w-8 h-8 text-foreground group-hover:text-primary transition-colors" />
              </div>
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                {room.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
