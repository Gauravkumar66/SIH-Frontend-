import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { Phone, MapPin, AlertTriangle, Clock, Heart, Brain, Zap } from 'lucide-react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  withRepeat,
  Easing,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const emergencyContacts = [
  { id: 1, name: 'Emergency Services', number: '911', description: 'Life-threatening emergencies' },
  { id: 2, name: 'Poison Control', number: '1-800-222-1222', description: 'Poisoning emergencies' },
  { id: 3, name: 'Crisis Text Line', number: 'Text HOME to 741741', description: 'Mental health crises' },
  { id: 4, name: 'Campus Health', number: '(555) 123-4567', description: 'Non-emergency health concerns' },
];

const emergencyProcedures = [
  {
    id: 1,
    title: 'Heart Attack',
    icon: Heart,
    color: '#EF4444',
    steps: [
      'Call 911 immediately',
      'Chew aspirin if available and not allergic',
      'Stay calm and seated',
      'Loosen tight clothing',
    ],
  },
  {
    id: 2,
    title: 'Stroke',
    icon: Brain,
    color: '#8B5CF6',
    steps: [
      'Call 911 immediately',
      'Note time symptoms started',
      'Stay with the person',
      'Do not give food or water',
    ],
  },
  {
    id: 3,
    title: 'Severe Allergic Reaction',
    icon: Zap,
    color: '#F59E0B',
    steps: [
      'Use epinephrine auto-injector if available',
      'Call 911',
      'Position person lying down',
      'Monitor breathing and pulse',
    ],
  },
];

export default function EmergencyScreen() {
  const pulseAnimation = useSharedValue(1);
  const emergencyButtonScale = useSharedValue(1);

  useEffect(() => {
    pulseAnimation.value = withRepeat(
      withTiming(1.1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnimation.value }],
  }));

  const emergencyButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: emergencyButtonScale.value }],
  }));

  const handleEmergencyCall = (number: string) => {
    emergencyButtonScale.value = withSpring(0.9, {}, () => {
      emergencyButtonScale.value = withSpring(1);
    });

    Alert.alert(
      'Emergency Call',
      `Call ${number}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call',
          style: 'destructive',
          onPress: () => {
            const phoneNumber = number.replace(/[^\d]/g, '');
            Linking.openURL(`tel:${phoneNumber}`);
          },
        },
      ]
    );
  };

  const ContactCard = ({ contact, index }: { contact: any; index: number }) => {
    const translateX = useSharedValue(-width);

    useEffect(() => {
      translateX.value = withSpring(0, {
        delay: index * 100,
        damping: 15,
        stiffness: 100,
      });
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }],
    }));

    return (
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          style={styles.contactCard}
          onPress={() => handleEmergencyCall(contact.number)}
        >
          <View style={styles.contactInfo}>
            <Text style={styles.contactName}>{contact.name}</Text>
            <Text style={styles.contactNumber}>{contact.number}</Text>
            <Text style={styles.contactDescription}>{contact.description}</Text>
          </View>
          <Phone size={24} color="#EF4444" strokeWidth={2} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const ProcedureCard = ({ procedure, index }: { procedure: any; index: number }) => {
    const scale = useSharedValue(0);
    const IconComponent = procedure.icon;

    useEffect(() => {
      scale.value = withSpring(1, {
        delay: index * 150,
        damping: 12,
        stiffness: 100,
      });
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    return (
      <Animated.View style={[styles.procedureCard, animatedStyle]}>
        <View style={[styles.procedureIcon, { backgroundColor: procedure.color }]}>
          <IconComponent size={28} color="#FFFFFF" strokeWidth={2} />
        </View>
        <Text style={styles.procedureTitle}>{procedure.title}</Text>
        {procedure.steps.map((step: string, stepIndex: number) => (
          <Text key={stepIndex} style={styles.procedureStep}>
            {stepIndex + 1}. {step}
          </Text>
        ))}
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Animated.View style={pulseStyle}>
          <AlertTriangle size={32} color="#FFFFFF" strokeWidth={2} />
        </Animated.View>
        <Text style={styles.headerTitle}>Emergency Information</Text>
        <Text style={styles.headerSubtitle}>Quick access to critical health resources</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={[styles.emergencyButton, emergencyButtonStyle]}>
          <TouchableOpacity
            style={styles.emergencyButtonInner}
            onPress={() => handleEmergencyCall('911')}
          >
            <Phone size={32} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.emergencyButtonText}>CALL 911</Text>
            <Text style={styles.emergencyButtonSubtext}>Emergency Services</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          {emergencyContacts.map((contact, index) => (
            <ContactCard key={contact.id} contact={contact} index={index} />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Procedures</Text>
          {emergencyProcedures.map((procedure, index) => (
            <ProcedureCard key={procedure.id} procedure={procedure} index={index} />
          ))}
        </View>

        <View style={styles.locationSection}>
          <MapPin size={24} color="#10B981" strokeWidth={2} />
          <Text style={styles.locationTitle}>Nearest Medical Facilities</Text>
          <Text style={styles.locationText}>
            Enable location services to find nearby hospitals, urgent care centers, and pharmacies.
          </Text>
          <TouchableOpacity style={styles.locationButton}>
            <Text style={styles.locationButtonText}>Find Nearby</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#EF4444',
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  emergencyButton: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  emergencyButtonInner: {
    backgroundColor: '#DC2626',
    paddingVertical: 24,
    paddingHorizontal: 32,
    alignItems: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  emergencyButtonText: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  emergencyButtonSubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  contactNumber: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#EF4444',
    marginBottom: 2,
  },
  contactDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  procedureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  procedureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  procedureTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 16,
  },
  procedureStep: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  locationSection: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  locationTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginTop: 12,
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  locationButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  locationButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
});