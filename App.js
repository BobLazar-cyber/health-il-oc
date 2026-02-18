import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, TouchableOpacity, Dimensions, I18nManager } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Activity, Flame, Heart, Moon, Trophy } from 'lucide-react-native';

// Force RTL for Hebrew
I18nManager.forceRTL(true);

const { width } = Dimensions.get('window');

const StatCard = ({ label, value, icon: Icon, color, subtitle }) => (
  <View style={styles.card}>
    <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
      <Icon color={color} size={24} />
    </View>
    <View style={styles.cardInfo}>
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardLabel}>{label}</Text>
    </View>
    {subtitle && <Text style={styles.cardSubtitle}>{subtitle}</Text>}
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header section with greeting and profile */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>שלום, גיא 👋</Text>
          <Text style={styles.date}>יום רביעי, 18 בפברואר</Text>
        </View>
        <TouchableOpacity style={styles.profileCircle}>
          <Activity color="#fff" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Daily progress rings */}
        <View style={styles.ringsContainer}>
          <View style={styles.mainRing}>
            <Text style={styles.ringPercentage}>82%</Text>
            <Text style={styles.ringSubtext}>היעד היומי</Text>
          </View>
          <View style={styles.miniStats}>
            <View style={styles.miniStatItem}>
              <Flame color="#FF5733" size={18} />
              <Text style={styles.miniStatValue}>1,240</Text>
              <Text style={styles.miniStatLabel}>קלוריות</Text>
            </View>
            <View style={styles.miniStatItem}>
              <Activity color="#33FF57" size={18} />
              <Text style={styles.miniStatValue}>8,420</Text>
              <Text style={styles.miniStatLabel}>צעדים</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>מדדים מרכזיים</Text>
        
        {/* Main health metrics grid */}
        <View style={styles.statsGrid}>
          <StatCard 
            label="דופק" 
            value="72 BPM" 
            icon={Heart} 
            color="#FF3366" 
            subtitle="במנוחה"
          />
          <StatCard 
            label="שינה" 
            value="7:24" 
            icon={Moon} 
            color="#3366FF" 
            subtitle="+12% מאתמול"
          />
        </View>

        <TouchableOpacity style={styles.workoutBtn}>
          <Text style={styles.workoutBtnText}>התחל אימון חדש</Text>
          <Trophy color="#000" size={20} />
        </TouchableOpacity>
      </ScrollView>

      {/* Tab bar navigation */}
      <View style={styles.nav}>
        <TouchableOpacity style={styles.navItem}>
          <Activity color="#00FFCC" size={24} />
          <Text style={[styles.navText, { color: '#00FFCC' }]}>בית</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Heart color="#888" size={24} />
          <Text style={styles.navText}>בריאות</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Trophy color="#888" size={24} />
          <Text style={styles.navText}>הישגים</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginTop: 10,
  },
  greeting: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  date: {
    color: '#888',
    fontSize: 14,
    marginTop: 4,
  },
  profileCircle: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 20,
  },
  ringsContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#111',
    padding: 20,
    borderRadius: 20,
    marginBottom: 25,
  },
  mainRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#00FFCC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringPercentage: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
  },
  ringSubtext: {
    color: '#888',
    fontSize: 12,
  },
  miniStats: {
    gap: 15,
  },
  miniStatItem: {
    alignItems: 'center',
  },
  miniStatValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  miniStatLabel: {
    color: '#888',
    fontSize: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'right',
  },
  statsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  card: {
    backgroundColor: '#111',
    width: (width - 55) / 2,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardLabel: {
    color: '#888',
    fontSize: 14,
  },
  cardSubtitle: {
    color: '#555',
    fontSize: 11,
    marginTop: 5,
  },
  workoutBtn: {
    backgroundColor: '#00FFCC',
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
    borderRadius: 15,
    marginTop: 30,
    gap: 10,
  },
  workoutBtnText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  nav: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    marginTop: 5,
    color: '#888',
  }
});
