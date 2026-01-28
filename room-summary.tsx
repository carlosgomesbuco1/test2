"use client";

import {
  ROOM_TYPES,
  QUALITY_LEVELS,
  FLOOR_TILE_TYPES,
  WALL_TILE_TYPES,
  PATTERNS,
  BATHROOM_ITEMS,
  SHOWER_TYPES,
  SHOWER_ENCLOSURES,
  calculateRoomPrice,
  formatPrice,
  type RoomConfig,
} from "@/lib/pricing-config";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface RoomSummaryProps {
  rooms: RoomConfig[];
  onRemoveRoom: (id: string) => void;
  onAddRoom: () => void;
  onShowResult: () => void;
}

export function RoomSummary({ rooms, onRemoveRoom, onAddRoom, onShowResult }: RoomSummaryProps) {
  const totalPrice = rooms.reduce((sum, room) => sum + calculateRoomPrice(room), 0);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">
          Ihre ausgewählten Bereiche
        </h2>
        <p className="text-muted-foreground">
          Möchten Sie weitere Bereiche hinzufügen oder direkt zur Kostenschätzung?
        </p>
      </div>

      <div className="space-y-4">
        {rooms.map((room, index) => {
          const roomInfo = ROOM_TYPES[room.roomType];
          const qualityInfo = QUALITY_LEVELS[room.qualityLevel];
          const floorTileInfo = FLOOR_TILE_TYPES[room.floorTileType];
          const floorPatternInfo = PATTERNS[room.floorPattern];
          const roomPrice = calculateRoomPrice(room);

          return (
            <div
              key={room.id}
              className="flex items-start justify-between p-4 bg-card border border-border"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Bereich {index + 1}
                  </span>
                  <h3 className="font-semibold text-lg text-foreground">{roomInfo.label}</h3>
                  <span className="text-xs px-2 py-0.5 bg-secondary text-muted-foreground">
                    {qualityInfo.label}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>
                    {room.floorArea} m² Boden • {floorTileInfo.label} • {floorPatternInfo.label}
                  </p>
                  {room.hasWallTiles && room.wallArea && room.wallTileType && (
                    <p>
                      {room.wallArea} m² Wand • {WALL_TILE_TYPES[room.wallTileType].label}
                      {room.wallPattern && ` • ${PATTERNS[room.wallPattern].label}`}
                    </p>
                  )}
                  {room.bathroomItems && room.bathroomItems.length > 0 && (
                    <p>
                      {room.bathroomItems.map((item) => BATHROOM_ITEMS[item].label).join(", ")}
                    </p>
                  )}
                  {room.showerType && (
                    <p>
                      {SHOWER_TYPES[room.showerType].label}
                      {room.showerEnclosure && room.showerEnclosure !== "keine" && 
                        ` • ${SHOWER_ENCLOSURES[room.showerEnclosure].label}`}
                    </p>
                  )}
                  {room.hasPool && <p>Poolbau inkl.</p>}
                  {room.hasDemolition && <p>Abrissarbeiten inkl.</p>}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-lg text-primary">
                  {formatPrice(roomPrice)}
                </span>
                <button
                  onClick={() => onRemoveRoom(room.id)}
                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  title="Bereich entfernen"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between p-4 bg-secondary">
        <span className="font-medium text-foreground">Zwischensumme</span>
        <span className="text-xl font-bold text-foreground">{formatPrice(totalPrice)}</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          variant="outline"
          onClick={onAddRoom}
          className="flex-1 py-6 text-lg gap-2 bg-transparent"
        >
          <span className="text-xl">+</span>
          Weiteren Bereich hinzufügen
        </Button>
        <Button
          onClick={onShowResult}
          className="flex-1 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Zur Kostenschätzung
        </Button>
      </div>
    </div>
  );
}
