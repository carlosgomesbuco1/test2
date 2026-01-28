"use client";

import {
  ROOM_TYPES,
  QUALITY_LEVELS,
  FLOOR_TILE_TYPES,
  calculateRoomPrice,
  calculateTotalPrice,
  formatPrice,
  type RoomConfig,
} from "@/lib/pricing-config";
import { Button } from "@/components/ui/button";
import { CheckCircle, Phone, Mail, ArrowLeft, RotateCcw } from "lucide-react";

interface QuoteResultProps {
  rooms: RoomConfig[];
  onStartOver: () => void;
  onBack: () => void;
}

export function QuoteResult({ rooms, onStartOver, onBack }: QuoteResultProps) {
  const { min, max, average } = calculateTotalPrice(rooms);

  return (
    <div className="space-y-8">
      {/* Ergebnis-Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">
          Ihre unverbindliche Kostenschätzung
        </h2>
      </div>

      {/* Preisanzeige */}
      <div className="p-8 bg-card border border-primary text-center space-y-2">
        <p className="text-muted-foreground text-sm uppercase tracking-wide font-medium">
          Geschätzte Gesamtkosten
        </p>
        <p className="text-4xl md:text-5xl font-bold text-foreground">
          ca. {formatPrice(min)} – {formatPrice(max)}
        </p>
        <p className="text-muted-foreground">
          inkl. Material und Arbeitszeit
        </p>
      </div>

      {/* Aufschlüsselung */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg text-foreground">Aufschlüsselung nach Bereichen</h3>

        <div className="space-y-3">
          {rooms.map((room, index) => {
            const roomInfo = ROOM_TYPES[room.roomType];
            const qualityInfo = QUALITY_LEVELS[room.qualityLevel];
            const floorTileInfo = FLOOR_TILE_TYPES[room.floorTileType];
            const roomPrice = calculateRoomPrice(room);

            return (
              <div
                key={room.id}
                className="flex items-center justify-between p-4 bg-secondary"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{roomInfo.label}</span>
                    <span className="text-xs px-2 py-0.5 bg-card text-muted-foreground">
                      {qualityInfo.label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {room.floorArea} m² Boden • {floorTileInfo.label}
                    {room.hasWallTiles && room.wallArea && ` • ${room.wallArea} m² Wand`}
                  </p>
                </div>
                <span className="font-semibold text-foreground">{formatPrice(roomPrice)}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary">
          <span className="font-semibold text-foreground">Gesamt (Durchschnitt)</span>
          <span className="text-xl font-bold text-primary">{formatPrice(average)}</span>
        </div>
      </div>

      {/* Hinweis */}
      <div className="p-4 bg-muted border border-border">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Hinweis:</strong> Dies ist ein unverbindlicher Richtpreis basierend auf Ihren Angaben. 
          Der genaue Preis wird nach einer Vor-Ort-Besichtigung festgelegt und kann je nach 
          tatsächlichem Zustand und spezifischen Anforderungen variieren.
        </p>
      </div>

      {/* Kontakt (optional) */}
      <div className="p-6 bg-card border border-border space-y-4">
        <h3 className="font-semibold text-lg text-foreground text-center">
          Interesse an einem persönlichen Angebot?
        </h3>
        <p className="text-sm text-muted-foreground text-center">
          Kontaktieren Sie uns gerne für eine unverbindliche Beratung vor Ort.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" className="gap-2 bg-transparent" asChild>
            <a href="tel:+4929328071234">
              <Phone className="w-4 h-4" />
              Anrufen
            </a>
          </Button>
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href="mailto:info@fliesenleger-balzer.de">
              <Mail className="w-4 h-4" />
              E-Mail schreiben
            </a>
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Keine Pflichtangaben erforderlich – Sie erhalten Ihren Richtpreis auch ohne Kontaktaufnahme.
        </p>
      </div>

      {/* Aktionen */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border">
        <Button variant="outline" onClick={onBack} className="flex-1 gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Bereiche bearbeiten
        </Button>
        <Button variant="outline" onClick={onStartOver} className="flex-1 gap-2 bg-transparent">
          <RotateCcw className="w-4 h-4" />
          Neue Berechnung starten
        </Button>
      </div>
    </div>
  );
}
