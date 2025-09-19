import { useState, useRef, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send, User, Bot, Plus } from "lucide-react";
import { chatmodelapi } from "../../service/api";
import axios from "axios";
const FarmerChatbot = () => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatSessions, setChatSessions] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const messagesEndRef = useRef(null);
  const user_id=localStorage.getItem('user_id');

  // Initialize with a default chat session
  useEffect(() => {
    const defaultSession = {
      id: "1",
      title: "General Farming Questions",
      messages: [
        {
          id: "welcome",
          content: "Hello! I'm your AI farming assistant. I can help you with crop management, pest control, soil health, weather planning, and general farming advice. What would you like to know?",
          sender: 'bot',
          timestamp: new Date()
        }
      ],
      lastActive: new Date()
    };
    setChatSessions([defaultSession]);
    setActiveChatId("1");
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatSessions, activeChatId]);

  const generateBotResponse = async (userMessage) => {
  try {
    const lowerMessage = userMessage.toLowerCase();
    console.log("Sending to API:", lowerMessage);
  
    // const res= await axios.post(`http://localhost:8000/chat/${chatSessions}`);
    // console.log(res);

    // const res = await chatmodelapi({
    //   user_id: user_id,
    //   farmerMessage: lowerMessage
    // });

    // console.log("API response:", res.data);

    return res.data?.reply || "Sorry, I didn’t understand that. Can you rephrase?";
  } catch (err) {
    console.error("Chat API error:", err);
    return "Sorry, I couldn’t connect to the farming assistant.";
  }
};


  const handleSendMessage = async () => {
    if (!currentMessage.trim() || !activeChatId) return;

    const userMessage = {
      id: Date.now().toString(),
      content: currentMessage,
      sender: 'user',
      timestamp: new Date()
    };

    // Add user message
    setChatSessions(prev => prev.map(session => 
      session.id === activeChatId 
        ? { ...session, messages: [...session.messages, userMessage], lastActive: new Date() }
        : session
    ));

    setCurrentMessage("");
    setIsLoading(true);
    let botreply=await generateBotResponse(currentMessage);
    console.log(botreply);
    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        content: botreply,
        sender: 'bot',
        timestamp: new Date()
      };

      setChatSessions(prev => prev.map(session => 
        session.id === activeChatId 
          ? { ...session, messages: [...session.messages, botResponse] }
          : session
      ));

      setIsLoading(false);
    }, 1500);
  };

  const createNewChat = async () => {
    const res= await axios.post("http://localhost:8000/chat/sessions");
    console.log(res);

    const newSession = {
      id: Date.now().toString(),
      title: `Chat ${chatSessions.length + 1}`,
      messages: [
        {
          id: "welcome-" + Date.now(),
          content: "Hello! I'm ready to help you with your farming questions. What would you like to discuss?",
          sender: 'bot',
          timestamp: new Date()
        }
      ],
      lastActive: new Date()
    };

    setChatSessions(prev => [...prev, newSession]);
    setActiveChatId(newSession.id);
  };

  const activeChat = chatSessions.find(session => session.id === activeChatId);

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 max-w-7xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Farmer Assistant Chatbot
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get instant answers to your farming questions from our AI-powered agricultural assistant.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {/* Chat Sessions Sidebar */}
          <Card className="shadow-medium md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Chat History</span>
                <Button
                  size="sm"
                  onClick={createNewChat}
                  className="h-8 w-8 p-0 bg-primary hover:bg-primary/90"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {chatSessions.map(session => (
                    <Button
                      key={session.id}
                      variant={activeChatId === session.id ? "default" : "ghost"}
                      className="w-full justify-start text-left p-3 h-auto"
                      onClick={() => setActiveChatId(session.id)}
                    >
                      <div className="truncate">
                        <div className="font-medium">{session.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {session.messages.length - 1} messages
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Window */}
          <Card className="shadow-medium md:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                {activeChat?.title || "Select a chat"}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {/* Messages */}
              <ScrollArea className="h-96 p-4">
                <div className="space-y-4">
                  {activeChat?.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <div className="mt-1">
                            {message.sender === 'user' ? (
                              <User className="h-4 w-4" />
                            ) : (
                              <Bot className="h-4 w-4" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm">{message.content}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-muted text-foreground rounded-lg p-3 max-w-[80%]">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4" />
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask me about crops, pests, soil, weather, or any farming question..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                    disabled={isLoading || !activeChatId}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={isLoading || !currentMessage.trim() || !activeChatId}
                    className="bg-gradient-primary hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FarmerChatbot;