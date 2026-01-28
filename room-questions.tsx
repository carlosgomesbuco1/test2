"use client";

import { useState } from "react";
import {
  ROOM_TYPES,
  QUALITY_LEVELS,
  FLOOR_TILE_TYPES,
  WALL_TILE_TYPES,
  PATTERNS,
  BATHROOM_ITEMS,
  SHOWER_TYPES,
  SHOWER_ENCLOSURES,
  type RoomType,
  type QualityLevel,
  type FloorTileType,
  type WallTileType,
  type PatternType,
  type BathroomItem,
  type ShowerType,
  type ShowerEnclosure,
  type RoomConfig,
} from "@/lib/pricing-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, ArrowRight, Check, Sparkles, Star } from "lucide-react";

interface RoomQuestionsProps {
  roomType: RoomType;
  onComplete: (config: RoomConfig) => void;
  onBack: () => void;
  roomIndex: number;
}

export function RoomQuestions({ roomType, onComplete, onBack, roomIndex }: RoomQuestionsProps) {
  const [step, setStep] = useState(0);
  
  // Grundeinstellungen
  const [qualityLevel, setQualityLevel] = useState<QualityLevel>("comfort");
  const [hasDemolition, setHasDemolition] = useState(false);
  
  // Bodenfliesen
  const [floorArea, setFloorArea] = useState<number>(0);
  const [floorTileType, setFloorTileType] = useState<FloorTileType>("normal");
  const [floorPattern, setFloorPattern] = useState<PatternType>("standard");
  
  // Wandfliesen
  const [hasWallTiles, setHasWallTiles] = useState(false);
  const [wallArea, setWallArea] = useState<number>(0);
  const [wallTileType, setWallTileType] = useState<WallTileType>("normal");
  const [wallPattern, setWallPattern] = useState<PatternType>("standard");
  
  // Bad-spezifisch
  const [bathroomItems, setBathroomItems] = useState<BathroomItem[]>([]);
  const [showerType, setShowerType] = useState<ShowerType>("duschtasse");
  const [showerEnclosure, setShowerEnclosure] = useState<ShowerEnclosure>("keine");
  
  // Außenbereich-spezifisch
  const [hasPool, setHasPool] = useState(false);

  const room = ROOM_TYPES[roomType];
  const isBathroom = roomType === "bad";
  const isOutdoor = roomType === "aussenbereich";

  const toggleBathroomItem = (item: BathroomItem) => {
    setBathroomItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleComplete = () => {
    const config: RoomConfig = {
      id: `${roomType}-${Date.now()}`,
      roomType,
      qualityLevel,
      hasDemolition,
      floorArea,
      floorTileType,
      floorPattern,
      hasWallTiles,
      wallArea: hasWallTiles ? wallArea : undefined,
      wallTileType: hasWallTiles ? wallTileType : undefined,
      wallPattern: hasWallTiles ? wallPattern : undefined,
      bathroomItems: isBathroom ? bathroomItems : undefined,
      showerType: isBathroom && bathroomItems.includes("dusche") ? showerType : undefined,
      showerEnclosure: isBathroom && bathroomItems.includes("dusche") ? showerEnclosure : undefined,
      hasPool: isOutdoor ? hasPool : undefined,
    };
    onComplete(config);
  };

  const canProceed = () => {
    if (step === 1) return floorArea > 0;
    if (step === 4 && hasWallTiles) return wallArea > 0;
    return true;
  };

  // Steps berechnen basierend auf Raumtyp und Auswahl
  const getSteps = () => {
    const steps = [
      "quality",      // 0: Comfort/Exklusiv
      "floorArea",    // 1: Quadratmeter Boden
      "floorType",    // 2: Bodenfliesen-Typ
      "floorPattern", // 3: Verlegemuster Boden
      "wallTiles",    // 4: Wandfliesen ja/nein + ggf. Quadratmeter
    ];
    
    if (hasWallTiles) {
      steps.push("wallType");    // 5: Wandfliesen-Typ
      steps.push("wallPattern"); // 6: Verlegemuster Wand
    }
    
    if (isBathroom) {
      steps.push("bathroomItems"); // Bad-Ausstattung
      if (bathroomItems.includes("dusche")) {
        steps.push("showerOptions"); // Dusch-Optionen
      }
    }
    
    if (isOutdoor) {
      steps.push("poolOption"); // Poolbau
    }
    
    steps.push("demolition"); // Abrissarbeiten
    
    return steps;
  };

  const steps = getSteps();
  const totalSteps = steps.length;
  const currentStepName = steps[step];

  const renderStep = () => {
    switch (currentStepName) {
      case "quality":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Welches Ausstattungsniveau wünschen Sie?
            </Label>
            <RadioGroup
              value={qualityLevel}
              onValueChange={(v) => setQualityLevel(v as QualityLevel)}
              className="space-y-3"
            >
              {Object.values(QUALITY_LEVELS).map((level) => (
                <label
                  key={level.id}
                  className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                >
                  <RadioGroupItem value={level.id} className="mt-1" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      {level.id === "comfort" ? (
                        <Star className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-primary" />
                      )}
                      <span className="font-medium text-foreground">{level.label}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{level.description}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>
        );

      case "floorArea":
        return (
          <div className="space-y-4">
            <Label htmlFor="floorArea" className="text-lg font-medium">
              Wie viele Quadratmeter sollen gefliest werden?
            </Label>
            <div className="flex items-center gap-3">
              <Input
                id="floorArea"
                type="number"
                min="1"
                max="500"
                value={floorArea || ""}
                onChange={(e) => setFloorArea(Number(e.target.value))}
                placeholder="z.B. 12"
                className="text-lg py-6 max-w-[200px]"
              />
              <span className="text-lg text-muted-foreground">m²</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Geben Sie die ungefähre Bodenfläche in Quadratmetern an.
            </p>
          </div>
        );

      case "floorType":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Welche Bodenfliesen sollen verlegt werden?
            </Label>
            <RadioGroup
              value={floorTileType}
              onValueChange={(v) => setFloorTileType(v as FloorTileType)}
              className="space-y-3"
            >
              {Object.values(FLOOR_TILE_TYPES).map((tile) => (
                <label
                  key={tile.id}
                  className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                >
                  <RadioGroupItem value={tile.id} className="mt-1" />
                  <div className="space-y-1">
                    <span className="font-medium text-foreground">{tile.label}</span>
                    <p className="text-sm text-muted-foreground">{tile.description}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>
        );

      case "floorPattern":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Welches Verlegemuster für den Boden?
            </Label>
            <RadioGroup
              value={floorPattern}
              onValueChange={(v) => setFloorPattern(v as PatternType)}
              className="space-y-3"
            >
              {Object.values(PATTERNS).map((p) => (
                <label
                  key={p.id}
                  className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                >
                  <RadioGroupItem value={p.id} className="mt-1" />
                  <div className="space-y-1">
                    <span className="font-medium text-foreground">{p.label}</span>
                    <p className="text-sm text-muted-foreground">{p.description}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>
        );

      case "wallTiles":
        return (
          <div className="space-y-6">
            <Label className="text-lg font-medium">
              Sollen auch Wandfliesen verlegt werden?
            </Label>

            <div className="space-y-4">
              <label className="flex items-center gap-3 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all">
                <Checkbox
                  checked={hasWallTiles}
                  onCheckedChange={(c) => setHasWallTiles(!!c)}
                />
                <span className="font-medium">Ja, Wandfliesen benötigt</span>
              </label>

              {hasWallTiles && (
                <div className="ml-6 space-y-3">
                  <Label htmlFor="wallArea">Wandfläche in m²</Label>
                  <div className="flex items-center gap-3">
                    <Input
                      id="wallArea"
                      type="number"
                      min="1"
                      max="200"
                      value={wallArea || ""}
                      onChange={(e) => setWallArea(Number(e.target.value))}
                      placeholder="z.B. 15"
                      className="text-lg py-6 max-w-[200px]"
                    />
                    <span className="text-lg text-muted-foreground">m²</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case "wallType":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Welche Wandfliesen sollen verlegt werden?
            </Label>
            <RadioGroup
              value={wallTileType}
              onValueChange={(v) => setWallTileType(v as WallTileType)}
              className="space-y-3"
            >
              {Object.values(WALL_TILE_TYPES).map((tile) => (
                <label
                  key={tile.id}
                  className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                >
                  <RadioGroupItem value={tile.id} className="mt-1" />
                  <div className="space-y-1">
                    <span className="font-medium text-foreground">{tile.label}</span>
                    <p className="text-sm text-muted-foreground">{tile.description}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>
        );

      case "wallPattern":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Welches Verlegemuster für die Wand?
            </Label>
            <RadioGroup
              value={wallPattern}
              onValueChange={(v) => setWallPattern(v as PatternType)}
              className="space-y-3"
            >
              {Object.values(PATTERNS).map((p) => (
                <label
                  key={p.id}
                  className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                >
                  <RadioGroupItem value={p.id} className="mt-1" />
                  <div className="space-y-1">
                    <span className="font-medium text-foreground">{p.label}</span>
                    <p className="text-sm text-muted-foreground">{p.description}</p>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>
        );

      case "bathroomItems":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Welche Sanitärobjekte gehören zum Bad?
            </Label>
            <p className="text-sm text-muted-foreground">
              Wählen Sie alle zutreffenden Optionen aus.
            </p>
            <div className="space-y-3">
              {Object.values(BATHROOM_ITEMS).map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                >
                  <Checkbox
                    checked={bathroomItems.includes(item.id as BathroomItem)}
                    onCheckedChange={() => toggleBathroomItem(item.id as BathroomItem)}
                  />
                  <span className="font-medium">{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case "showerOptions":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <Label className="text-lg font-medium">
                Welche Duschart wünschen Sie?
              </Label>
              <RadioGroup
                value={showerType}
                onValueChange={(v) => setShowerType(v as ShowerType)}
                className="space-y-3"
              >
                {Object.values(SHOWER_TYPES).map((type) => (
                  <label
                    key={type.id}
                    className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                  >
                    <RadioGroupItem value={type.id} className="mt-1" />
                    <div className="space-y-1">
                      <span className="font-medium text-foreground">{type.label}</span>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <Label className="text-lg font-medium">
                Welche Duschabtrennung benötigen Sie?
              </Label>
              <RadioGroup
                value={showerEnclosure}
                onValueChange={(v) => setShowerEnclosure(v as ShowerEnclosure)}
                className="space-y-3"
              >
                {Object.values(SHOWER_ENCLOSURES).map((enc) => (
                  <label
                    key={enc.id}
                    className="flex items-start gap-4 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all"
                  >
                    <RadioGroupItem value={enc.id} className="mt-1" />
                    <div className="space-y-1">
                      <span className="font-medium text-foreground">{enc.label}</span>
                      {enc.description && (
                        <p className="text-sm text-muted-foreground">{enc.description}</p>
                      )}
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </div>
        );

      case "poolOption":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Soll ein Pool gefliest werden?
            </Label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all">
                <Checkbox
                  checked={hasPool}
                  onCheckedChange={(c) => setHasPool(!!c)}
                />
                <div className="space-y-1">
                  <span className="font-medium">Ja, Poolbau mit Fliesen</span>
                  <p className="text-sm text-muted-foreground">
                    Inklusive professioneller Pool-Verfliesung
                  </p>
                </div>
              </label>
            </div>
          </div>
        );

      case "demolition":
        return (
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              Müssen Abrissarbeiten durchgeführt werden?
            </Label>
            <p className="text-sm text-muted-foreground">
              Alte Fliesen oder Beläge entfernen, Untergrund vorbereiten.
            </p>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border border-border cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all">
                <Checkbox
                  checked={hasDemolition}
                  onCheckedChange={(c) => setHasDemolition(!!c)}
                />
                <div className="space-y-1">
                  <span className="font-medium">Ja, Abrissarbeiten erforderlich</span>
                  <p className="text-sm text-muted-foreground">
                    Beinhaltet Entfernung alter Beläge und Untergrundvorbereitung
                  </p>
                </div>
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const isLastStep = step === totalSteps - 1;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Zurück zur Auswahl</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {room.label} – Schritt {step + 1} von {totalSteps}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-secondary overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
        />
      </div>

      <div className="min-h-[350px]">{renderStep()}</div>

      <div className="flex justify-between pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Zurück
        </Button>

        {isLastStep ? (
          <Button onClick={handleComplete} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Check className="w-4 h-4" />
            Bereich abschließen
          </Button>
        ) : (
          <Button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canProceed()}
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Weiter
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
