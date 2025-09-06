import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Heart, Thermometer, Brain, Stethoscope, Shield, Activity, TrendingUp, Users } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  interpolate,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const healthCategories = [
  {
    id: 1,
    title: 'Heart Health',
    description: 'Cardiovascular wellness and prevention',
    icon: Heart,
    gradient: ['#EF4444', '#DC2626'],
    image: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Mental Health',
    description: 'Mental wellness and support resources',
    icon: Brain,
    gradient: ['#8B5CF6', '#7C3AED'],
    image: 'https://images.pexels.com/photos/3692887/pexels-photo-3692887.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Preventive Care',
    description: 'Regular checkups and preventive measures',
    icon: Shield,
    gradient: ['#10B981', '#059669'],
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    title: 'Nutrition',
    description: 'Healthy eating habits and guidelines',
    icon: Activity,
    gradient: ['#F59E0B', '#D97706'],
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const healthStats = [
  { label: 'Active Users', value: '100K+', icon: Users, color: '#10B981' },
  { label: 'Health Tips', value: '500+', icon: Heart, color: '#EF4444' },
  { label: 'Success Rate', value: '95%', icon: TrendingUp, color: '#3B82F6' },
];

export default function HealthScreen() {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [0, 100],
          [0, -20],
          'clamp'
        ),
      },
    ],
    opacity: interpolate(
      scrollY.value,
      [0, 100],
      [1, 0.8],
      'clamp'
    ),
  }));

  const HealthCard = ({ category, index }: { category: any; index: number }) => {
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

    const IconComponent = category.icon;

    return (
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <Animated.View style={[styles.healthCard, animatedStyle]}>
          <Image source={{ uri: category.image }} style={styles.cardImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.cardOverlay}
          />
          <View style={styles.cardContent}>
            <LinearGradient
              colors={category.gradient}
              style={styles.iconContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <IconComponent size={24} color="#FFFFFF" strokeWidth={2} />
            </LinearGradient>
            <Text style={styles.cardTitle}>{category.title}</Text>
            <Text style={styles.cardDescription}>{category.description}</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const StatCard = ({ stat, index }: { stat: any; index: number }) => {
    const scale = useSharedValue(0);
    const IconComponent = stat.icon;

    useEffect(() => {
      scale.value = withSpring(1, {
        delay: index * 100,
        damping: 12,
        stiffness: 100,
      });
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    return (
      <Animated.View style={[styles.statCard, animatedStyle]}>
        <View style={[styles.statIcon, { backgroundColor: stat.color }]}>
          <IconComponent size={20} color="#FFFFFF" strokeWidth={2} />
        </View>
        <Text style={styles.statValue}>{stat.value}</Text>
        <Text style={styles.statLabel}>{stat.label}</Text>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.header, headerAnimatedStyle]}>
        <Text style={styles.headerTitle}>Health Center</Text>
        <Text style={styles.headerSubtitle}>Your wellness journey starts here</Text>
      </Animated.View>

      <Animated.ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        <View style={styles.heroSection}>
          <LinearGradient
            colors={['#1E293B', '#0F172A']}
            style={styles.heroGradient}
          >
            <Text style={styles.heroTitle}>Evidence-Based Health Information</Text>
            <Text style={styles.heroSubtitle}>
              Trusted medical guidance powered by AI and verified by healthcare professionals
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Platform Statistics</Text>
          <View style={styles.statsGrid}>
            {healthStats.map((stat, index) => (
              <StatCard key={index} stat={stat} index={index} />
            ))}
          </View>
        </View>

        <View style={styles.categoriesContainer}>
          <Text style={styles.sectionTitle}>Health Categories</Text>
          <View style={styles.categoriesGrid}>
            {healthCategories.map((category, index) => (
              <HealthCard key={category.id} category={category} index={index} />
            ))}
          </View>
        </View>

        <View style={styles.institutionSection}>
          <LinearGradient
            colors={['#3B82F6', '#1D4ED8']}
            style={styles.institutionCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.institutionTitle}>For Educational Institutions</Text>
            <Text style={styles.institutionDescription}>
              Specialized health resources designed for schools and colleges, including curriculum guides and emergency protocols.
            </Text>
            <TouchableOpacity style={styles.institutionButton}>
              <Text style={styles.institutionButtonText}>Access Resources</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Animated.ScrollView>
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
  heroSection: {
    margin: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: 24,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    textAlign: 'center',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  healthCard: {
    width: (width - 60) / 2,
    height: 200,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 16,
  },
  institutionSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  institutionCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  institutionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  institutionDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  institutionButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  institutionButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
});