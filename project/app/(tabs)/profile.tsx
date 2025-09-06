import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import { User, Settings, Bell, Shield, HelpCircle, FileText, Download, Star, ChevronRight, Edit } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

const profileOptions = [
  { id: 1, title: 'Personal Information', icon: User, color: '#3B82F6' },
  { id: 2, title: 'Notification Settings', icon: Bell, color: '#10B981' },
  { id: 3, title: 'Privacy & Security', icon: Shield, color: '#8B5CF6' },
  { id: 4, title: 'Help & Support', icon: HelpCircle, color: '#F59E0B' },
  { id: 5, title: 'Health Records', icon: FileText, color: '#EF4444' },
  { id: 6, title: 'Download Resources', icon: Download, color: '#06B6D4' },
];

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [healthReminders, setHealthReminders] = useState(true);
  
  const profileImageScale = useSharedValue(1);
  const headerOpacity = useSharedValue(0);

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 800 });
  }, []);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
  }));

  const ProfileOption = ({ option, index }: { option: any; index: number }) => {
    const translateX = useSharedValue(100);
    const scale = useSharedValue(1);
    const IconComponent = option.icon;

    useEffect(() => {
      translateX.value = withSpring(0, {
        delay: index * 75,
        damping: 15,
        stiffness: 100,
      });
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [
        { translateX: translateX.value },
        { scale: scale.value },
      ],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.98);
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
    };

    return (
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.7}
      >
        <Animated.View style={[styles.optionCard, animatedStyle]}>
          <View style={[styles.optionIcon, { backgroundColor: option.color }]}>
            <IconComponent size={20} color="#FFFFFF" strokeWidth={2} />
          </View>
          <Text style={styles.optionTitle}>{option.title}</Text>
          <ChevronRight size={20} color="#64748B" strokeWidth={2} />
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const handleProfileImagePress = () => {
    profileImageScale.value = withSpring(0.9, {}, () => {
      profileImageScale.value = withSpring(1);
    });
  };

  const profileImageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: profileImageScale.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Text style={styles.headerSubtitle}>Manage your health journey</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={[styles.profileSection, headerAnimatedStyle]}>
          <LinearGradient
            colors={['#1E293B', '#334155']}
            style={styles.profileCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <TouchableOpacity onPress={handleProfileImagePress}>
              <Animated.View style={[styles.profileImageContainer, profileImageStyle]}>
                <Image
                  source={{
                    uri: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
                  }}
                  style={styles.profileImage}
                />
                <View style={styles.editBadge}>
                  <Edit size={12} color="#FFFFFF" strokeWidth={2} />
                </View>
              </Animated.View>
            </TouchableOpacity>
            <Text style={styles.profileName}>Health User</Text>
            <Text style={styles.profileEmail}>user@healthcenter.edu</Text>
            <View style={styles.profileStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>24</Text>
                <Text style={styles.statLabel}>Health Tips Saved</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>18</Text>
                <Text style={styles.statLabel}>Articles Read</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>7</Text>
                <Text style={styles.statLabel}>Days Streak</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Quick Settings</Text>
          
          <View style={styles.settingCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Bell size={20} color="#10B981" strokeWidth={2} />
                <Text style={styles.settingTitle}>Health Notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#374151', true: '#10B981' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={styles.settingDivider} />

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Bell size={20} color="#3B82F6" strokeWidth={2} />
                <Text style={styles.settingTitle}>Health Reminders</Text>
              </View>
              <Switch
                value={healthReminders}
                onValueChange={setHealthReminders}
                trackColor={{ false: '#374151', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Account Options</Text>
          {profileOptions.map((option, index) => (
            <ProfileOption key={option.id} option={option} index={index} />
          ))}
        </View>

        <View style={styles.ratingSection}>
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            style={styles.ratingCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Star size={24} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.ratingTitle}>Rate Our App</Text>
            <Text style={styles.ratingText}>
              Help us improve health education by sharing your feedback
            </Text>
            <TouchableOpacity style={styles.ratingButton}>
              <Text style={styles.ratingButtonText}>Rate Now</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </ScrollView>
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
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#0F172A',
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  profileCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    marginBottom: 20,
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#10B981',
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#334155',
    marginHorizontal: 16,
  },
  settingsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  settingCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  settingDivider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 16,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  optionsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  optionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    flex: 1,
  },
  ratingSection: {
    paddingHorizontal: 20,
  },
  ratingCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  ratingTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  ratingButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  ratingButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
});