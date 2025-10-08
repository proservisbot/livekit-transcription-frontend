import { useEffect, useState } from "react";
import {
  useConnectionState,
  useMaybeRoomContext,
} from "@livekit/components-react";
import {
  ConnectionState,
  Participant,
  RoomEvent,
  TrackPublication,
  TranscriptionSegment,
} from "livekit-client";

export function useTranscriber() {
  const state = useConnectionState();
  const room = useMaybeRoomContext();
  const [transcriptions, setTranscriptions] = useState<{
    [participantIdentity: string]: TranscriptionSegment[];
  }>({});

  useEffect(() => {
    if (state === ConnectionState.Disconnected) {
      setTranscriptions({});
    }
  }, [state]);

  useEffect(() => {
    if (!room) {
      return;
    }

    const updateTranscriptions = (
      segments: TranscriptionSegment[],
      participant?: Participant,
      publication?: TrackPublication
    ) => {
      if (!participant) return;

      console.log('Transcription received:', { identity: participant.identity, segments: segments.map(s => ({ id: s.id, text: s.text })) });

      setTranscriptions((prev) => {
        const newTranscriptions = { ...prev };
        const identity = participant.identity;
        if (!newTranscriptions[identity]) {
          newTranscriptions[identity] = [];
        }
        for (const segment of segments) {
          const existingIndex = newTranscriptions[identity].findIndex(s => s.id === segment.id);
          if (existingIndex >= 0) {
            // Update existing
            newTranscriptions[identity][existingIndex] = segment;
          } else {
            // Add new
            newTranscriptions[identity].push(segment);
          }
        }
        // Sort by firstReceivedTime
        newTranscriptions[identity].sort((a, b) => a.firstReceivedTime - b.firstReceivedTime);
        return newTranscriptions;
      });
    };

    room.on(RoomEvent.TranscriptionReceived, updateTranscriptions);
    return () => {
      room.off(RoomEvent.TranscriptionReceived, updateTranscriptions);
    };
  }, [room, state]);

  return { state, transcriptions };
}
