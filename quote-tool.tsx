"use client";

import { useState } from "react";
import { RoomSelector } from "./room-selector";
import { RoomQuestions } from "./room-questions";
import { RoomSummary } from "./room-summary";
import { QuoteResult } from "./quote-result";
import { type RoomConfig, type RoomType } from "@/lib/pricing-config";

type Step = "select-room" | "room-questions" | "room-summary" | "result";

export function QuoteTool() {
  const [step, setStep] = useState<Step>("select-room");
  const [selectedRoomType, setSelectedRoomType] = useState<RoomType | null>(null);
  const [rooms, setRooms] = useState<RoomConfig[]>([]);

  const handleRoomSelect = (roomType: RoomType) => {
    setSelectedRoomType(roomType);
    setStep("room-questions");
  };

  const handleRoomComplete = (config: RoomConfig) => {
    setRooms((prev) => [...prev, config]);
    setSelectedRoomType(null);
    setStep("room-summary");
  };

  const handleRemoveRoom = (id: string) => {
    setRooms((prev) => prev.filter((r) => r.id !== id));
    if (rooms.length === 1) {
      setStep("select-room");
    }
  };

  const handleAddRoom = () => {
    setStep("select-room");
  };

  const handleShowResult = () => {
    setStep("result");
  };

  const handleStartOver = () => {
    setRooms([]);
    setSelectedRoomType(null);
    setStep("select-room");
  };

  const handleBackToRoomSelect = () => {
    setSelectedRoomType(null);
    if (rooms.length > 0) {
      setStep("room-summary");
    } else {
      setStep("select-room");
    }
  };

  const handleBackToSummary = () => {
    setStep("room-summary");
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-card border border-border p-6 md:p-8">
        {step === "select-room" && <RoomSelector onSelect={handleRoomSelect} />}

        {step === "room-questions" && selectedRoomType && (
          <RoomQuestions
            roomType={selectedRoomType}
            onComplete={handleRoomComplete}
            onBack={handleBackToRoomSelect}
            roomIndex={rooms.length}
          />
        )}

        {step === "room-summary" && rooms.length > 0 && (
          <RoomSummary
            rooms={rooms}
            onRemoveRoom={handleRemoveRoom}
            onAddRoom={handleAddRoom}
            onShowResult={handleShowResult}
          />
        )}

        {step === "result" && rooms.length > 0 && (
          <QuoteResult
            rooms={rooms}
            onStartOver={handleStartOver}
            onBack={handleBackToSummary}
          />
        )}
      </div>
    </div>
  );
}
