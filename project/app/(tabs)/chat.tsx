import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Send, Bot, User, Mic, Plus, Menu } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const healthResponses = {
  fever: "If you have a fever, rest, stay hydrated, and monitor your temperature. Seek medical attention if fever exceeds 103°F (39.4°C) or persists for more than 3 days.",
  headache: "For headaches, try resting in a dark room, staying hydrated, and gentle neck stretches. Persistent or severe headaches should be evaluated by a healthcare provider.",
  covid: "COVID-19 symptoms include fever, cough, fatigue, and loss of taste/smell. If you suspect COVID-19, get tested, isolate yourself, and consult healthcare providers for guidance.",
  flu: "Flu symptoms include fever, body aches, fatigue, and respiratory symptoms. Rest, fluids, and antiviral medications (if prescribed) can help. Get your annual flu vaccination for prevention.",
  default: "Thank you for your question. For specific medical concerns, please consult with a healthcare professional. I can provide general health information and preventive care tips.",
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m WellBot, your AI health assistant. How can I help you with health information and disease prevention today?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  const getHealthResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('fever') || lowerInput.includes('temperature')) {
      return healthResponses.fever;
    } else if (lowerInput.includes('headache') || lowerInput.includes('head')) {
      return healthResponses.headache;
    } else if (lowerInput.includes('covid') || lowerInput.includes('coronavirus')) {
      return healthResponses.covid;
    } else if (lowerInput.includes('flu') || lowerInput.includes('influenza')) {
      return healthResponses.flu;
    } else {
      return healthResponses.default;
    }
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getHealthResponse(inputText),
        isBot: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
    }, 1500);

    setInputText('');
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const MessageBubble = ({ message, index }: { message: Message; index: number }) => {
    const translateY = useSharedValue(50);
    const opacity = useSharedValue(0);

    useEffect(() => {
      translateY.value = withSpring(0, { damping: 15, stiffness: 100 });
      opacity.value = withTiming(1, { duration: 600 });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    }));

    return (
      <Animated.View style={[styles.messageContainer, animatedStyle]}>
        <View
          style={[
            styles.messageBubble,
            message.isBot ? styles.botBubble : styles.userBubble,
          ]}
        >
          <View style={styles.messageHeader}>
            {message.isBot ? (
              <Bot size={16} color="#10B981" strokeWidth={2} />
            ) : (
              <User size={16} color="#FFFFFF" strokeWidth={2} />
            )}
            <Text style={[
              styles.messageHeaderText,
              { color: message.isBot ? '#10B981' : '#FFFFFF' }
            ]}>
              {message.isBot ? 'WellBot' : 'You'}
            </Text>
          </View>
          <Text style={[
            styles.messageText,
            { color: message.isBot ? '#E2E8F0' : '#FFFFFF' }
          ]}>
            {message.text}
          </Text>
          <Text style={[
            styles.timestamp,
            { color: message.isBot ? '#64748B' : 'rgba(255,255,255,0.7)' }
          ]}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <LinearGradient
              colors={['#8B5CF6', '#06B6D4', '#10B981']}
              style={styles.logoContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Bot size={20} color="#FFFFFF" strokeWidth={2} />
            </LinearGradient>
            <Text style={styles.headerTitle}>WellBot Chat</Text>
          </View>
          <TouchableOpacity style={styles.menuButton}>
            <Menu size={24} color="#94A3B8" strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map((message, index) => (
            <MessageBubble key={message.id} message={message} index={index} />
          ))}
        </ScrollView>

        {/* Input Container */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TouchableOpacity style={styles.addButton}>
              <Plus size={20} color="#94A3B8" strokeWidth={2} />
            </TouchableOpacity>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Ask about symptoms, diseases, or prevention..."
              placeholderTextColor="#64748B"
              multiline
              maxLength={500}
            />
            <TouchableOpacity style={styles.micButton}>
              <Mic size={20} color="#94A3B8" strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuDotsButton}>
              <View style={styles.menuDots}>
                <View style={styles.dot}></View>
                <View style={styles.dot}></View>
                <View style={styles.dot}></View>
              </View>
            </TouchableOpacity>
          </View>
          {inputText.trim() && (
            <TouchableOpacity
              style={styles.sendButton}
              onPress={sendMessage}
            >
              <Send size={20} color="#FFFFFF" strokeWidth={2} />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: '#0F172A',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    marginBottom: 16,
  },
  messageBubble: {
    maxWidth: width * 0.8,
    padding: 16,
    borderRadius: 16,
  },
  botBubble: {
    backgroundColor: '#1E293B',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  userBubble: {
    backgroundColor: '#3B82F6',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  messageHeaderText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 6,
  },
  messageText: {
    fontSize: 15,
    fontFamily: 'Inter-Regular',
    lineHeight: 22,
    marginBottom: 8,
  },
  timestamp: {
    fontSize: 11,
    fontFamily: 'Inter-Regular',
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#0F172A',
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 48,
  },
  addButton: {
    marginRight: 12,
    padding: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#FFFFFF',
    maxHeight: 120,
    paddingVertical: 4,
  },
  micButton: {
    marginLeft: 12,
    padding: 4,
  },
  menuDotsButton: {
    marginLeft: 8,
    padding: 4,
  },
  menuDots: {
    flexDirection: 'row',
    gap: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#94A3B8',
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});