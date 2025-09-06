import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  ImageBackground,
  Modal,
  SafeAreaView,
} from 'react-native';
import { Heart, Shield, Activity, Stethoscope, MessageCircle, FileText, Menu, Home, User, BookOpen, Bell, Search, Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import HealthCarousel from '@/components/HealthCarousel';
import { healthTips } from '@/constants/HealthData';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  interpolate,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const navigationOptions = [
  {
    id: 1,
    title: 'Home',
    icon: Home,
    color: '#3B82F6',
    route: '/(tabs)/index',
  },
  {
    id: 2,
    title: 'Chat',
    icon: MessageCircle,
    color: '#3B82F6',
    route: '/(tabs)/chat',
  },
  {
    id: 3,
    title: 'Health',
    icon: Heart,
    color: '#EF4444',
    route: '/(tabs)/health',
  },
  {
    id: 4,
    title: 'Assess',
    icon: FileText,
    color: '#F59E0B',
    route: '/(tabs)/assess',
  },
  {
    id: 5,
    title: 'Learn',
    icon: BookOpen,
    color: '#10B981',
    route: '/(tabs)/learn',
  },
  {
    id: 6,
    title: 'Profile',
    icon: User,
    color: '#8B5CF6',
    route: '/(tabs)/profile',
  },
];

export default function HomeScreen() {
  const fadeInValue = useSharedValue(0);
  const slideValue = useSharedValue(50);
  const [menuVisible, setMenuVisible] = useState(false);
  const menuSlideAnim = useSharedValue(-300); // Start from left (off-screen)

  useEffect(() => {
    fadeInValue.value = withTiming(1, { duration: 800 });
    slideValue.value = withSpring(0, { damping: 15, stiffness: 100 });
  }, []);

  const openMenu = () => {
    setMenuVisible(true);
    menuSlideAnim.value = withSpring(0, { damping: 15, stiffness: 120 });
  };

  const closeMenu = () => {
    menuSlideAnim.value = withTiming(-300, { duration: 250 });
    setTimeout(() => setMenuVisible(false), 250);
  };

  const menuAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: menuSlideAnim.value }],
  }));

  return (
    <ImageBackground 
      source={require('@/assets/images/backround-gradient-colorful-modern-design_677411-4246.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={openMenu}
          >
            <Menu size={24} color="#1F2937" strokeWidth={2} />
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <Image 
              source={require('@/assets/images/logo.png')}
              style={styles.headerLogo}
              resizeMode="contain"
            />
            <Text style={styles.headerTitle}>WellBot AI</Text>
          </View>
          
          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={24} color="#1F2937" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Main Chat Interface */}
          <View style={styles.mainChatSection}>
            <Text style={styles.chatTitle}>Chat with WellBot AI</Text>
            <Text style={styles.chatSubtitle}>Ask me anything about your health</Text>
            
            <View style={styles.chatBubble}>
              <Text style={styles.chatBubbleText}>Hello! I'm WellBot AI, your personal health assistant. How can I help you today?</Text>
            </View>
            
            <View style={styles.inputContainer}>
              <View style={styles.messageInput}>
                <MessageCircle size={20} color="#6B7280" strokeWidth={2} />
                <Text style={styles.inputPlaceholder}>Type your message...</Text>
              </View>
              <TouchableOpacity style={styles.sendButton}>
                <Text style={styles.sendText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Suggestions */}
          <View style={styles.suggestionsSection}>
            <Text style={styles.sectionTitle}>Quick Questions</Text>
            <View style={styles.suggestionsGrid}>
              <TouchableOpacity style={styles.suggestionCard}>
                <Heart size={20} color="#EF4444" strokeWidth={2} />
                <Text style={styles.suggestionText}>Check my health</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.suggestionCard}>
                <Activity size={20} color="#10B981" strokeWidth={2} />
                <Text style={styles.suggestionText}>Daily activities</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.suggestionCard}>
                <Shield size={20} color="#F59E0B" strokeWidth={2} />
                <Text style={styles.suggestionText}>Emergency help</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.suggestionCard}>
                <BookOpen size={20} color="#3B82F6" strokeWidth={2} />
                <Text style={styles.suggestionText}>Learn more</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Recent Conversations */}
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recent Conversations</Text>
            <View style={styles.conversationCard}>
              <View style={styles.conversationItem}>
                <View style={styles.conversationIcon}>
                  <MessageCircle size={16} color="#3B82F6" strokeWidth={2} />
                </View>
                <View style={styles.conversationContent}>
                  <Text style={styles.conversationTitle}>Health Assessment</Text>
                  <Text style={styles.conversationTime}>2 hours ago</Text>
                </View>
              </View>
              
              <View style={styles.conversationItem}>
                <View style={styles.conversationIcon}>
                  <Heart size={16} color="#EF4444" strokeWidth={2} />
                </View>
                <View style={styles.conversationContent}>
                  <Text style={styles.conversationTitle}>Heart Rate Question</Text>
                  <Text style={styles.conversationTime}>Yesterday</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

      {/* Navigation Menu Modal */}
      <Modal
        animationType="none"
        transparent={true}
        visible={menuVisible}
        onRequestClose={closeMenu}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={closeMenu}
        >
          <Animated.View 
            style={[styles.menuContainer, menuAnimatedStyle]}
            onStartShouldSetResponder={() => true}
          >
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Navigation Menu</Text>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={closeMenu}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.menuScrollView}>
              {navigationOptions.map((option) => {
                const IconComponent = option.icon;
                return (
                  <TouchableOpacity
                    key={option.id}
                    style={styles.menuItem}
                    onPress={() => {
                      closeMenu();
                      // Navigation logic can be added here
                    }}
                  >
                    <View style={[styles.menuIcon, { backgroundColor: option.color }]}>
                      <IconComponent size={20} color="#FFFFFF" strokeWidth={2} />
                    </View>
                    <Text style={styles.menuItemText}>{option.title}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'rgba(248, 250, 252, 0.3)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  menuButton: {
    padding: 8,
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    width: 32,
    height: 32,
    marginRight: 8,
    backgroundColor: '#000000',
    borderRadius: 6,
    padding: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  notificationButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  mainChatSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  chatTitle: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  chatSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  chatBubble: {
    backgroundColor: '#000000',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    borderTopLeftRadius: 4,
  },
  chatBubbleText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#FFFFFF',
    lineHeight: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  messageInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  inputPlaceholder: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#6B7280',
    fontFamily: 'Inter-Regular',
  },
  sendButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 25,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  sendText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  suggestionsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  suggestionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    width: (width - 56) / 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  suggestionText: {
    marginLeft: 8,
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1F2937',
    flex: 1,
  },
  recentSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  conversationCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  conversationIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  conversationContent: {
    flex: 1,
  },
  conversationTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#1F2937',
    marginBottom: 2,
  },
  conversationTime: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  menuContainer: {
    backgroundColor: '#FFFFFF',
    width: '80%',
    height: '100%',
    paddingTop: 60,
    paddingBottom: 40,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  menuTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 24,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  menuScrollView: {
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
});