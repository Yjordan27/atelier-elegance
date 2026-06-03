'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Bot, X, Send, User, Loader2, MessageSquareWarning } from 'lucide-react';
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { clientAssistant } from '@/ai/flows/client-assistant-flow';
import { cn } from '@/lib/utils';

export function FloatingAssistant() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chat, setChat] = useState<{ role: 'user' | 'model'; content: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat, isTyping]);

  if (!user) return null;

  const handleSend = async () => {
    if (!message.trim() || isTyping) return;

    const userMessage = message.trim();
    setMessage('');
    setChat((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      const result = await clientAssistant({
        message: userMessage,
        history: chat.slice(-5)
      });

      setChat((prev) => [...prev, { role: 'model', content: result.response }]);

      // Guardar en Firestore para que el admin pueda ver la conversación
      const roomId = `room_${user.uid}`;
      const messagesRef = collection(firestore, 'chatRooms', roomId, 'messages');
      
      await addDoc(messagesRef, {
        senderId: 'ai_assistant',
        senderName: 'Asistente TramaPro',
        text: result.response,
        type: 'text',
        timestamp: serverTimestamp()
      });

      if (result.shouldEscalate) {
        // Notificar al admin actualizando el estado de la sala
        const roomRef = doc(firestore, 'chatRooms', roomId);
        await updateDoc(roomRef, {
          needsAdmin: true,
          lastEscalationReason: result.escalationReason || 'Intervención manual solicitada por IA',
          lastUpdate: serverTimestamp()
        });
        
        setChat((prev) => [...prev, { 
          role: 'model', 
          content: 'He notificado a un administrador para que revise tu caso personalmente. Te responderán pronto por aquí.' 
        }]);
      }
    } catch (error) {
      console.error('Error in assistant:', error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen ? (
        <Card className="w-80 md:w-96 h-[500px] shadow-2xl rounded-[2rem] border-none flex flex-col overflow-hidden animate-in slide-in-from-bottom-4">
          <CardHeader className="bg-primary text-white p-4 flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6" />
              <CardTitle className="text-lg font-headline">Asistente TramaPro</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/10">
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-background" ref={scrollRef}>
            <div className="bg-accent/10 p-3 rounded-2xl text-xs text-primary font-bold flex gap-2">
              <Bot className="w-4 h-4 shrink-0" />
              ¡Hola! Soy tu asistente. ¿En qué puedo ayudarte hoy?
            </div>
            {chat.map((msg, idx) => (
              <div key={idx} className={cn("flex", msg.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div className={cn(
                  "max-w-[85%] p-3 rounded-2xl text-sm shadow-sm",
                  msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-primary border rounded-tl-none'
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <Loader2 className="w-4 h-4 animate-spin text-accent" />
                  <span className="text-xs text-muted-foreground">Escribiendo...</span>
                </div>
              </div>
            )}
          </CardContent>
          <div className="p-4 bg-white border-t flex gap-2">
            <Input 
              placeholder="Pregunta algo..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="rounded-xl h-11"
            />
            <Button size="icon" onClick={handleSend} disabled={isTyping} className="rounded-xl h-11 w-11 shrink-0">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </Card>
      ) : (
        <Button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl hover:scale-110 transition-transform flex items-center justify-center p-0"
        >
          <Bot className="w-8 h-8" />
        </Button>
      )}
    </div>
  );
}
