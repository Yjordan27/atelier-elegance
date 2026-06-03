
"use client";

import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Send, 
  Mic, 
  Square, 
  User, 
  Scissors, 
  ChevronLeft,
  Volume2
} from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useCollection } from "@/firebase";
import { collection, addDoc, serverTimestamp, query, orderBy } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/use-memo-firebase";

export default function ClientChatPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // For MVP, we use a single chat room for the user vs admin
  const roomId = user?.uid ? `room_${user.uid}` : "loading";

  const messagesQuery = useMemoFirebase(() => {
    if (!firestore || roomId === "loading") return null;
    return query(
      collection(firestore, "chatRooms", roomId, "messages"),
      orderBy("timestamp", "asc")
    );
  }, [firestore, roomId]);

  const { data: messages } = useCollection(messagesQuery);

  const sendMessage = async (payload: { text?: string; audio?: string; type: "text" | "audio" }) => {
    if (!firestore || !user || (!payload.text && !payload.audio)) return;

    const messagesRef = collection(firestore, "chatRooms", roomId, "messages");
    addDoc(messagesRef, {
      senderId: user.uid,
      senderName: user.displayName || user.email,
      text: payload.text || null,
      audioUrl: payload.audio || null,
      type: payload.type,
      timestamp: serverTimestamp()
    });
    setText("");
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Audio = reader.result as string;
          sendMessage({ audio: base64Audio, type: "audio" });
        };
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("No se pudo acceder al micrófono", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl flex flex-col">
        <header className="mb-6 flex items-center justify-between">
          <Link href="/dashboard/client" className="text-muted-foreground hover:text-primary flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Volver al Panel
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary-foreground">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg">TramaPro Soporte</h1>
              <p className="text-xs text-green-500 font-bold">Admin en Línea</p>
            </div>
          </div>
        </header>

        <Card className="flex-1 border-none shadow-xl rounded-[2rem] overflow-hidden bg-white flex flex-col mb-4">
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 min-h-[400px]">
            {messages?.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground space-y-2">
                <p>Inicia una conversación con nuestro taller.</p>
                <p className="text-xs">Estamos aquí para ayudarte con tus medidas y diseños.</p>
              </div>
            )}
            {messages?.map((msg: any) => (
              <div key={msg.id} className={`flex ${msg.senderId === user?.uid ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-4 rounded-2xl ${msg.senderId === user?.uid ? 'bg-primary text-white rounded-tr-none' : 'bg-background text-primary rounded-tl-none border'}`}>
                  {msg.type === "audio" ? (
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-5 h-5" />
                      <audio controls src={msg.audioUrl} className="h-8 max-w-[200px]" />
                    </div>
                  ) : (
                    <p className="text-sm">{msg.text}</p>
                  )}
                  <p className="text-[10px] mt-1 opacity-70 text-right">
                    {msg.timestamp?.toDate().toLocaleTimeString([], { hour: '2-numeric', minute: '2-numeric' })}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>

          <div className="p-4 bg-background/50 border-t flex items-center gap-3">
            <div className="relative flex-1">
              <Input 
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage({ text, type: "text" })}
                placeholder="Escribe tu mensaje..."
                className="h-12 rounded-xl pr-12 border-none bg-white shadow-sm"
              />
              <Button 
                onClick={() => sendMessage({ text, type: "text" })}
                size="icon" 
                variant="ghost" 
                className="absolute right-1 top-1/2 -translate-y-1/2 text-primary hover:text-accent"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>

            {isRecording ? (
              <Button 
                onClick={stopRecording}
                size="icon" 
                className="w-12 h-12 rounded-xl bg-red-500 hover:bg-red-600 animate-pulse"
              >
                <Square className="w-5 h-5" />
              </Button>
            ) : (
              <Button 
                onClick={startRecording}
                size="icon" 
                variant="outline"
                className="w-12 h-12 rounded-xl border-primary/20 text-primary hover:bg-primary hover:text-white"
              >
                <Mic className="w-5 h-5" />
              </Button>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}
