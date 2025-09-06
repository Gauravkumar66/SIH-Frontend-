import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import { BookOpen, Clock, Users, TrendingUp, ChevronRight, Play } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  interpolate,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const educationalContent = [
  {
    id: 1,
    title: 'Understanding COVID-19 Prevention',
    category: 'Infectious Diseases',
    readTime: '5 min read',
    popularity: '2.3K views',
    image: 'https://images.pexels.com/photos/4031818/pexels-photo-4031818.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Comprehensive guide on COVID-19 prevention, vaccination, and safety measures.',
    gradient: ['#EF4444', '#DC2626'],
  },
  {
    id: 2,
    title: 'Mental Health in Schools',
    category: 'Mental Wellness',
    readTime: '8 min read',
    popularity: '1.8K views',
    image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Supporting student mental health through awareness and intervention.',
    gradient: ['#8B5CF6', '#7C3AED'],
  },
  {
    id: 3,
    title: 'Nutrition Guidelines',
    category: 'Nutrition',
    readTime: '6 min read',
    popularity: '3.1K views',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Evidence-based nutrition recommendations for optimal health.',
    gradient: ['#10B981', '#059669'],
  },
  {
    id: 4,
    title: 'Vaccination Schedules',
    category: 'Immunization',
    readTime: '4 min read',
    popularity: '1.5K views',
    image: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Current vaccination guidelines and schedules for all age groups.',
    gradient: ['#3B82F6', '#1D4ED8'],
  },
];

const diseasePreventionTips = [
  'Wash hands frequently with soap for at least 20 seconds',
  'Maintain physical distance when sick',
  'Eat a balanced diet rich in fruits and vegetables',
  'Exercise regularly to boost immune system',
  'Get adequate sleep (7-9 hours for adults)',
  'Stay up to date with vaccinations',
];

export default function LearnScreen() {
  const scrollY = useSharedValue(0);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % diseasePreventionTips.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const ContentCard = ({ item, index }: { item: any; index: number }) => {
    const translateY = useSharedValue(100);
    const scale = useSharedValue(1);

    useEffect(() => {
      translateY.value = withSpring(0, {
        delay: index * 100,
        damping: 15,
        stiffness: 100,
      });
    }, [index]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [
        { translateY: translateY.value },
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
        activeOpacity={0.9}
      >
        <Animated.View style={[styles.contentCard, animatedStyle]}>
          <Image source={{ uri: item.image }} style={styles.contentImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.imageOverlay}
          />
          <LinearGradient
            colors={item.gradient}
            style={styles.categoryBadge}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.categoryText}>{item.category}</Text>
          </LinearGradient>
          <View style={styles.contentInfo}>
            <Text style={styles.contentTitle}>{item.title}</Text>
            <Text style={styles.contentDescription}>{item.description}</Text>
            <View style={styles.contentMeta}>
              <View style={styles.metaItem}>
                <Clock size={14} color="#94A3B8" strokeWidth={2} />
                <Text style={styles.metaText}>{item.readTime}</Text>
              </View>
              <View style={styles.metaItem}>
                <TrendingUp size={14} color="#94A3B8" strokeWidth={2} />
                <Text style={styles.metaText}>{item.popularity}</Text>
              </View>
            </View>
          </View>
          <View style={styles.playButton}>
            <Play size={16} color="#FFFFFF" strokeWidth={2} />
          </View>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const tipOpacity = useSharedValue(1);

  useEffect(() => {
    tipOpacity.value = withTiming(0, { duration: 200 }, () => {
      tipOpacity.value = withTiming(1, { duration: 400 });
    });
  }, [currentTipIndex]);

  const tipAnimatedStyle = useAnimatedStyle(() => ({
    opacity: tipOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Learn & Discover</Text>
        <Text style={styles.headerSubtitle}>Evidence-based health education</Text>
      </View>

      <Animated.ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        <View style={styles.tipOfTheDayContainer}>
          <LinearGradient
            colors={['#1E293B', '#334155']}
            style={styles.tipCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.tipHeader}>
              <BookOpen size={24} color="#10B981" strokeWidth={2} />
              <Text style={styles.tipHeaderText}>Prevention Tip</Text>
            </View>
            <Animated.View style={tipAnimatedStyle}>
              <Text style={styles.tipText}>{diseasePreventionTips[currentTipIndex]}</Text>
            </Animated.View>
          </LinearGradient>
        </View>

        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Featured Articles</Text>
          {educationalContent.map((item, index) => (
            <ContentCard key={item.id} item={item} index={index} />
          ))}
        </View>

        <View style={styles.institutionSection}>
          <Text style={styles.sectionTitle}>For Educational Institutions</Text>
          <LinearGradient
            colors={['#3B82F6', '#1D4ED8']}
            style={styles.institutionCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Users size={32} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.institutionTitle}>Institutional Resources</Text>
            <Text style={styles.institutionDescription}>
              Access specialized content for schools and colleges, including curriculum guides, 
              health screening protocols, and emergency preparedness materials.
            </Text>
            <TouchableOpacity style={styles.institutionButton}>
              <Text style={styles.institutionButtonText}>Access Resources</Text>
              <ChevronRight size={16} color="#FFFFFF" strokeWidth={2} />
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
  tipOfTheDayContainer: {
    margin: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  tipCard: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipHeaderText: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  tipText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    lineHeight: 24,
  },
  featuredSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  contentCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
    position: 'relative',
  },
  contentImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    top: 120,
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  contentInfo: {
    padding: 16,
  },
  contentTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  contentDescription: {
    fontSize: 13,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
    lineHeight: 18,
    marginBottom: 12,
  },
  contentMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#94A3B8',
  },
  playButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  institutionSection: {
    padding: 20,
    paddingTop: 10,
  },
  institutionCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  institutionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  institutionButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
});