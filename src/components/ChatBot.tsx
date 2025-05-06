import { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, X, Mic, Volume2, VolumeX, ChevronDown, Sparkles, Lightbulb, Wand2, Bot, User, Stars, Zap, MessageSquare } from 'lucide-react';
import { chatbotResponses, quickQuestions, productDatabase, serviceDatabase } from '@/data/chatbotData';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { useTheme } from "next-themes";
import { cn } from '@/lib/utils';

// Define SpeechRecognition types
interface SpeechRecognitionEvent extends Event {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  start: () => void;
  stop: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isTyping?: boolean;
}

const ChatBot = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: chatbotResponses.greeting,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const controls = useAnimationControls();

  // Add message helper function
  const addMessage = useCallback((message: Message) => {
    setMessages(prev => [...prev, message]);
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  // Toggle chatbot window
  const toggleChatBot = useCallback(() => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsExpanded(false);
    }
    controls.start({
      scale: [1, 1.1, 1],
      rotate: [0, 10, -10, 0],
      transition: { duration: 0.5 }
    });
  }, [isOpen, controls]);

  // Expand/collapse chatbot
  const toggleExpand = useCallback(() => {
    setIsExpanded(!isExpanded);
  }, [isExpanded]);

  // Toggle mute state
  const toggleMute = useCallback(() => {
    if (synthRef.current?.speaking) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
    setIsMuted(!isMuted);
  }, [isMuted]);

  // Start/stop voice input
  const toggleVoiceInput = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
        addMessage({
          id: `listening-${Date.now()}`,
          text: "I'm listening... Please speak now",
          sender: 'bot',
          timestamp: new Date()
        });
      } catch (e) {
        console.error('Speech recognition failed:', e);
        setIsListening(false);
        addMessage({
          id: `error-${Date.now()}`,
          text: "Voice input isn't working right now. Please try typing instead.",
          sender: 'bot',
          timestamp: new Date()
        });
      }
    }
  }, [isListening, addMessage]);

  // Speak text with natural pauses
  const speak = useCallback((text: string) => {
    if (isMuted || !synthRef.current) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();
    setIsSpeaking(true);

    // Split text into sentences for more natural speech
    const sentences = text.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);

    // Get the best available voice
    const voices = synthRef.current.getVoices();
    const preferredVoice = voices.find(v => v.name.includes('Google') && v.lang.includes('en')) ||
      voices.find(v => v.lang.includes('en'));

    sentences.forEach((sentence, index) => {
      const utterance = new SpeechSynthesisUtterance(sentence);
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onend = () => {
        if (index === sentences.length - 1) {
          setIsSpeaking(false);
        }
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      // Add slight delay between sentences
      setTimeout(() => {
        if (!isMuted) {
          synthRef.current?.speak(utterance);
        }
      }, index * 800);
    });
  }, [isMuted]);

  // Simulate typing animation
  const simulateTyping = useCallback((response: string, callback: (fullText: string) => void) => {
    let i = 0;
    const speed = 10 + Math.random() * 15; // variable typing speed
    const fullText = response;
    let typedText = '';

    const type = () => {
      if (i < fullText.length) {
        typedText += fullText.charAt(i);
        callback(typedText);
        i++;
        setTimeout(type, speed);
      } else {
        callback(fullText);
      }
    };

    type();
  }, []);

  // Enhanced response generation
  const getBotResponse = useCallback(async (text: string): Promise<string> => {
    const lowerText = text.toLowerCase().trim();

    // Check for greetings
    if (/(hi|hello|hey|greetings|good\s(morning|afternoon|evening))\b/i.test(lowerText)) {
      return `${chatbotResponses.greeting}\n\n${getQuickQuestions('General')}`;
    }

    // Check for thanks
    if (/(thanks|thank you|appreciate|grateful)/i.test(lowerText)) {
      return chatbotResponses.thanks;
    }

    // Check for help requests
    if (/(help|support|assistance|problem|issue)/i.test(lowerText)) {
      return `${chatbotResponses.help}\n\n${getQuickQuestions('General')}`;
    }

    // Product inquiries
    if (/(show|find|look|search|see).*(product|asset|item|template|mockup|font|icon|illustration|kit)/i.test(lowerText)) {
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));
      setIsProcessing(false);

      const categoryMatch = lowerText.match(/(mockup|template|font|icon|illustration|ui kit|psd|vector|3d)/i);
      const category = categoryMatch ? categoryMatch[0].toLowerCase() : null;

      const priceMatch = lowerText.match(/(under|below|less than)\s(\d+)/i);
      const maxPrice = priceMatch ? parseInt(priceMatch[2]) : null;

      const products = getProductRecommendations(category, maxPrice);
      return `${chatbotResponses.productSearch}\n\n${products}\n\n${getQuickQuestions('Products')}`;
    }

    // Service inquiries
    if (/(hire|need|want|look).*(designer|service|logo|brand|ui|ux|graphic|illustration)/i.test(lowerText)) {
      setIsProcessing(true);
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));
      setIsProcessing(false);

      const serviceTypeMatch = lowerText.match(/(logo|brand|ui|ux|web|graphic|illustration|print|social media)/i);
      const serviceType = serviceTypeMatch ? serviceTypeMatch[0].toLowerCase() : null;

      const services = getServiceRecommendations(serviceType);
      return `${chatbotResponses.serviceSearch}\n\n${services}\n\n${getQuickQuestions('Services')}`;
    }

    // Price inquiries
    if (/(price|cost|how much|pricing|rate|fee)/i.test(lowerText)) {
      return `${chatbotResponses.priceQuestion}\n\n${getQuickQuestions('Products')}`;
    }

    // Checkout/payment questions
    if (/(checkout|payment|pay|purchase|buy|card|credit|debit|paypal)/i.test(lowerText)) {
      return `${chatbotResponses.checkoutHelp}\n\n${getQuickQuestions('Technical')}`;
    }

    // Mockup questions
    if (/(mockup|preview|upload|apply|put).*(design|logo|art|image)/i.test(lowerText)) {
      return `${chatbotResponses.mockupHelp}\n\n${getQuickQuestions('Technical')}`;
    }

    // Designer questions
    if (/(designer|artist|professional|expert)/i.test(lowerText)) {
      return `${chatbotResponses.designerInfo}\n\n${getQuickQuestions('Services')}`;
    }

    // Fallback with contextual understanding
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));
    setIsProcessing(false);
    return `${chatbotResponses.fallback}\n\n${getQuickQuestions('General')}`;
  }, []);

  // Get product recommendations with filters
  const getProductRecommendations = useCallback((category: string | null, maxPrice: number | null): string => {
    let products = [...productDatabase];

    if (category) {
      products = products.filter(p =>
        p.category.toLowerCase().includes(category) ||
        p.tags.some(tag => tag.toLowerCase().includes(category))
      );
    }

    if (maxPrice) {
      products = products.filter(p => p.price <= maxPrice);
    }

    if (products.length === 0) {
      return "I couldn't find products matching your criteria. Here are some popular items instead:\n" +
        productDatabase.slice(0, 3).map(p =>
          `• ${p.name} (${p.price} TND) - ${p.description.slice(0, 60)}...`
        ).join('\n');
    }

    return products.slice(0, 3).map(p =>
      `• ${p.name} (${p.price} TND) - ${p.description.slice(0, 80)}...`
    ).join('\n');
  }, []);

  // Get service recommendations with filters
  const getServiceRecommendations = useCallback((serviceType: string | null): string => {
    let services = [...serviceDatabase];

    if (serviceType) {
      services = services.filter(s =>
        s.category.toLowerCase().includes(serviceType) ||
        s.name.toLowerCase().includes(serviceType)
      );
    }

    if (services.length === 0) {
      return "I couldn't find services matching your criteria. Here are our most popular services:\n" +
        serviceDatabase.slice(0, 2).map(s =>
          `• ${s.name} (${s.priceRange}) - ${s.description.slice(0, 70)}...`
        ).join('\n');
    }

    return services.slice(0, 2).map(s =>
      `• ${s.name} (${s.priceRange}) - ${s.description.slice(0, 90)}...`
    ).join('\n');
  }, []);

  // Get formatted quick questions for a category
  const getQuickQuestions = useCallback((category: string): string => {
    const questions = quickQuestions
      .filter(q => q.category === category)
      .slice(0, 3)
      .map(q => `• "${q.text}"`)
      .join('\n');

    return questions ? `You might ask:\n${questions}` : '';
  }, []);

  // Send message handler
  const handleSendMessage = useCallback(async (text?: string) => {
    const messageText = text || inputText;
    if (!messageText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    addMessage(userMessage);

    if (!text) {
      setInputText('');
    }

    // Add temporary typing indicator
    const typingMessage: Message = {
      id: `typing-${Date.now()}`,
      text: '',
      sender: 'bot',
      timestamp: new Date(),
      isTyping: true
    };

    addMessage(typingMessage);

    // Generate bot response after a short delay
    const botResponse = await getBotResponse(messageText);

    // Remove typing indicator
    setMessages(prev => prev.filter(msg => msg.id !== typingMessage.id));

    // Add the message with typing animation
    const botMessage: Message = {
      id: `bot-${Date.now()}`,
      text: '',
      sender: 'bot',
      timestamp: new Date()
    };

    addMessage(botMessage);

    simulateTyping(botResponse, (typedText) => {
      setMessages(prev => prev.map(msg =>
        msg.id === botMessage.id ? { ...msg, text: typedText } : msg
      ));

      // Speak when complete if not expanded
      if (typedText === botResponse && !isExpanded) {
        speak(botResponse);
      }
    });
  }, [inputText, addMessage, getBotResponse, simulateTyping, speak, isExpanded]);

  // Handle quick question selection
  const handleQuickQuestion = useCallback((question: string) => {
    setInputText(question);
    setTimeout(() => {
      handleSendMessage(question);
    }, 100);
  }, [handleSendMessage]);

  // Filter categories for quick questions
  const categories = [...new Set(quickQuestions.map(q => q.category))];

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Speech recognition setup
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          setIsListening(false);
          handleSendMessage(transcript);
        };

        recognitionRef.current.onerror = (event: SpeechRecognitionErrorEvent) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
          addMessage({
            id: `error-${Date.now()}`,
            text: "Sorry, I couldn't understand your voice. Could you try typing instead?",
            sender: 'bot',
            timestamp: new Date()
          });
        };
      }

      // Speech synthesis setup
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [addMessage, handleSendMessage]);

  return (
    <>
      {/* Chat toggle button */}
      <motion.div
        className="fixed bottom-6 right-6 w-[68px] h-[68px] rounded-full bg-gradient-to-br from-primary to-primary/80 text-white flex items-center justify-center shadow-xl cursor-pointer transition-all hover:scale-110 z-50 group hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)] dark:hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]"
        onClick={toggleChatBot}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        exit={{ opacity: 0, y: 20 }}
      >
        {/* Pulsing ring animation */}
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-75" />
        <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse" />

        {isOpen ? (
          <X className="h-8 w-8 transition-all group-hover:rotate-90 relative z-10" />
        ) : (
          <div className="relative z-10">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                transition: { duration: 2, repeat: Infinity }
              }}
            >
              <MessageCircle className="h-8 w-8 transition-all group-hover:scale-110" />
            </motion.div>
            {messages.length > 1 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse shadow-lg">
                {messages.length - 1}
              </span>
            )}
          </div>
        )}

        {/* Tooltip */}
        <div className="absolute right-full mr-4 bg-white dark:bg-gray-800 px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">
          Chat with us
          <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-white dark:bg-gray-800"></div>
        </div>
      </motion.div>

      {/* Chatbot container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={cn(
              "fixed bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 border border-gray-200 dark:border-gray-700",
              isExpanded ? "bottom-0 right-0 w-full h-full max-w-5xl mx-auto" : "bottom-24 right-5 w-96 h-[38rem]"
            )}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Chatbot header */}
            <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <motion.div
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm"
                  animate={{
                    rotate: isProcessing ? 360 : 0,
                    scale: isProcessing ? 1.1 : 1,
                    transition: { duration: 2, repeat: Infinity, ease: "linear" }
                  }}
                >
                  {isProcessing ? (
                    <Wand2 className="h-5 w-5" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                </motion.div>
                <div>
                  <div className="text-lg font-semibold">AssetHub AI</div>
                  <div className="text-xs opacity-80 flex items-center gap-1">
                    {isProcessing ? (
                      <>
                        <Zap className="h-3 w-3 text-yellow-300 animate-pulse" />
                        <span>Researching your question...</span>
                      </>
                    ) : (
                      <>
                        <Stars className="h-3 w-3 text-yellow-300" />
                        <span>Premium design assistant</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={toggleMute}
                  className={cn(
                    "p-2 rounded-full transition-colors",
                    isMuted ? "bg-white/10 text-white" : "bg-white/20 text-white hover:bg-white/30",
                    isSpeaking && "bg-purple-500/20"
                  )}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? (
                    <VolumeX className="h-5 w-5" />
                  ) : (
                    <Volume2 className="h-5 w-5" />
                  )}
                </button>
                <button
                  onClick={toggleExpand}
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  aria-label={isExpanded ? 'Minimize' : 'Maximize'}
                >
                  <ChevronDown className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
                <button
                  onClick={toggleChatBot}
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Chatbot messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.isTyping ? (
                    <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                      <div className="flex space-x-1.5 items-center">
                        <div className="text-sm text-gray-600 dark:text-gray-300 mr-2">Thinking</div>
                        <div className="h-2 w-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="h-2 w-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="h-2 w-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  ) : (
                    <motion.div
                      className={cn(
                        "max-w-[90%] rounded-2xl p-4 relative overflow-hidden",
                        msg.sender === 'user'
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none shadow-lg"
                          : "bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-bl-none shadow-sm"
                      )}
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Sender icon */}
                      <div className="absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-sm">
                        {msg.sender === 'user' ? (
                          <User className="h-3 w-3 text-white" />
                        ) : (
                          <Bot className="h-3 w-3 text-blue-500" />
                        )}
                      </div>

                      {/* Message content */}
                      <div className="whitespace-pre-wrap text-sm md:text-base relative z-10 pl-8">
                        {msg.text.split('\n').map((paragraph, i) => (
                          <p key={i} className="mb-2 last:mb-0">{paragraph}</p>
                        ))}
                      </div>

                      {/* Message footer */}
                      <div className={cn(
                        "flex items-center justify-between mt-2 pt-2",
                        msg.sender === 'user' ? "border-t border-white/20" : "border-t border-gray-200 dark:border-gray-600"
                      )}>
                        <div className={cn(
                          "text-xs flex items-center",
                          msg.sender === 'user' ? "text-white/70" : "text-gray-500 dark:text-gray-400"
                        )}>
                          {msg.sender === 'bot' && (
                            <Lightbulb className="h-3 w-3 mr-1 text-yellow-500" />
                          )}
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>

                        {msg.sender === 'bot' && msg.text && (
                          <button
                            onClick={() => {
                              if (isSpeaking) {
                                synthRef.current?.cancel();
                                setIsSpeaking(false);
                              } else {
                                speak(msg.text);
                              }
                            }}
                            className={cn(
                              "p-1.5 rounded-full transition-colors",
                              isSpeaking ? "bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-300" :
                                "bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:hover:bg-blue-800"
                            )}
                            aria-label={isSpeaking ? "Stop reading" : "Read message"}
                          >
                            {isSpeaking ? (
                              <VolumeX className="h-3.5 w-3.5" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick questions section */}
            <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3">
              <div className="flex overflow-x-auto pb-2 scrollbar-hide">
                <div className="flex space-x-2">
                  {categories.map((category) => (
                    <motion.button
                      key={category}
                      onClick={() => setActiveCategory(activeCategory === category ? null : category)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-all",
                        activeCategory === category
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
                      )}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {category}
                    </motion.button>
                  ))}
                </div>
              </div>

              {activeCategory && (
                <motion.div
                  className="mt-2 grid grid-cols-1 gap-2"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {quickQuestions
                    .filter(q => q.category === activeCategory)
                    .map((question) => (
                      <motion.button
                        key={question.id}
                        onClick={() => handleQuickQuestion(question.text)}
                        className="px-3 py-2 text-sm text-left bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-start"
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="text-blue-500 mr-2">•</span>
                        {question.text}
                      </motion.button>
                    ))}
                </motion.div>
              )}
            </div>

            {/* Input area */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
              <div className="flex items-center space-x-2">
                <Input
                  type="text"
                  placeholder="Ask me anything about design..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 rounded-xl px-4 py-3 bg-gray-100 dark:bg-gray-800 border-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-purple-500 text-gray-900 dark:text-white"
                />
                <motion.button
                  onClick={toggleVoiceInput}
                  className={cn(
                    "p-3 rounded-xl flex items-center justify-center",
                    isListening
                      ? "bg-red-500 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  )}
                  aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                  animate={isListening ? {
                    scale: [1, 1.05, 1],
                    transition: { duration: 1, repeat: Infinity }
                  } : {}}
                >
                  <Mic className="h-5 w-5" />
                </motion.button>
                <motion.button
                  onClick={() => handleSendMessage()}
                  disabled={!inputText.trim()}
                  className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center shadow-md"
                  aria-label="Send message"
                  whileHover={{ scale: inputText.trim() ? 1.05 : 1 }}
                  whileTap={{ scale: inputText.trim() ? 0.95 : 1 }}
                >
                  <Send className="h-5 w-5" />
                </motion.button>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                {isListening ? (
                  <motion.span
                    className="flex items-center justify-center"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="h-2 w-2 rounded-full bg-red-500 mr-1.5" />
                    Listening... Speak now
                  </motion.span>
                ) : (
                  "Type your question or tap the mic to speak"
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;