import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { FileText, CheckCircle, AlertCircle, Clock, TrendingUp, Activity } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const assessmentCategories = [
  {
    id: 1,
    title: 'Symptom Checker',
    description: 'Quick assessment of your symptoms',
    icon: AlertCircle,
    gradient: ['#EF4444', '#DC2626'],
    duration: '3-5 min',
  },
  {
    id: 2,
    title: 'Mental Health Check',
    description: 'Evaluate your mental wellness',
    icon: Activity,
    gradient: ['#8B5CF6', '#7C3AED'],
    duration: '5-7 min',
  },
  {
    id: 3,
    title: 'Risk Assessment',
    description: 'Identify potential health risks',
    icon: TrendingUp,
    gradient: ['#F59E0B', '#D97706'],
    duration: '4-6 min',
  },
  {
    id: 4,
    title: 'Wellness Score',
    description: 'Overall health and lifestyle evaluation',
    icon: CheckCircle,
    gradient: ['#10B981', '#059669'],
    duration: '6-8 min',
  },
];

export default function AssessScreen() {
  const AssessmentCard = ({ assessment, index }: { assessment: any; index: number }) => {
    const scale = useSharedValue(1);
    const rotateY = useSharedValue(0);
    const translateY = useSharedValue(100);

    useEffect(() => {
      translateY.value = withSpring(0, {
        delay: index * 150,
        damping: 15,
        stiffness: 100,
      });
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [
        { scale: scale.value },
        { perspective: 1000 },
        { rotateY: `${rotateY.value}deg` },
        { translateY: translateY.value },
      ],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.95);
      rotateY.value = withTiming(5, { duration: 200 });
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
      rotateY.value = withTiming(0, { duration: 200 });
    };

    const IconComponent = assessment.icon;

    return (
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <Animated.View style={[styles.assessmentCard, animatedStyle]}>
          <LinearGradient
            colors={assessment.gradient}
            style={styles.cardGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <IconComponent size={24} color="#FFFFFF" strokeWidth={2} />
              </View>
              <View style={styles.durationBadge}>
                <Clock size={12} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.durationText}>{assessment.duration}</Text>
              </View>
            </View>
            <Text style={styles.cardTitle}>{assessment.title}</Text>
            <Text style={styles.cardDescription}>{assessment.description}</Text>
            <TouchableOpacity style={styles.startButton}>
              <Text style={styles.startButtonText}>Start Assessment</Text>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Health Assessment</Text>
        <Text style={styles.headerSubtitle}>Evaluate your health and get personalized insights</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.introSection}>
          <LinearGradient
            colors={['#1E293B', '#334155']}
            style={styles.introCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <FileText size={32} color="#3B82F6" strokeWidth={2} />
            <Text style={styles.introTitle}>Quick Health Assessments</Text>
            <Text style={styles.introDescription}>
              Get personalized health insights through our evidence-based assessment tools. 
              All assessments are designed by healthcare professionals.
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.assessmentsContainer}>
          <Text style={styles.sectionTitle}>Available Assessments</Text>
          <View style={styles.assessmentsGrid}>
            {assessmentCategories.map((assessment, index) => (
              <AssessmentCard key={assessment.id} assessment={assessment} index={index} />
            ))}
          </View>
        </View>

        <View style={styles.disclaimerSection}>
          <View style={styles.disclaimerCard}>
            <AlertCircle size={24} color="#F59E0B" strokeWidth={2} />
            <Text style={styles.disclaimerTitle}>Important Disclaimer</Text>
            <Text style={styles.disclaimerText}>
              These assessments are for educational purposes only and do not replace professional medical advice. 
              Always consult with healthcare providers for medical concerns.
            </Text>
          </View>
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
  introSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  introCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  introTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  introDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  assessmentsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  assessmentsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  assessmentCard: {
    width: (width - 60) / 2,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: 20,
    minHeight: 220,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  durationText: {
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 18,
    marginBottom: 16,
  },
  startButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  startButtonText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  disclaimerSection: {
    paddingHorizontal: 20,
  },
  disclaimerCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  disclaimerTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 8,
  },
  disclaimerText: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 18,
  },
});