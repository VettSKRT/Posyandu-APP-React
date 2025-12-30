import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { COLORS } from '../../constants/Colors';

export default function HomeScreen() {
  const router = useRouter();

  const menuItems = [
    {
      id: 'balita',
      title: 'Balita',
      icon: 'baby' as const,
      color: COLORS.balita,
      route: '/balita',
      description: 'Data & Penimbangan Balita',
    },
    {
      id: 'ibuHamil',
      title: 'Ibu Hamil',
      icon: 'woman' as const,
      color: COLORS.ibuHamil,
      route: '/ibu-hamil',
      description: 'Data & Pemeriksaan Ibu Hamil',
    },
    {
      id: 'lansia',
      title: 'Lansia',
      icon: 'people' as const,
      color: COLORS.lansia,
      route: '/lansia',
      description: 'Data & Pemeriksaan Lansia',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Selamat Datang 👋</Text>
            <Text style={styles.subtitle}>Posyandu Digital</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: COLORS.balita + '15' }]}>
            <Ionicons name={"people-outline" as React.ComponentProps<typeof Ionicons>['name']} size={24} color={COLORS.balita} />
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Balita</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: COLORS.ibuHamil + '15' }]}>
            <Ionicons name="woman" size={24} color={COLORS.ibuHamil} />
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Ibu Hamil</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: COLORS.lansia + '15' }]}>
            <Ionicons name="people" size={24} color={COLORS.lansia} />
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Lansia</Text>
          </View>
        </View>

        {/* Menu Section */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Menu Utama</Text>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuCard, { borderLeftColor: item.color }]}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.7}
            >
                <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                  <Ionicons name={item.icon as React.ComponentProps<typeof Ionicons>['name']} size={32} color={item.color} />
                </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuDescription}>{item.description}</Text>
              </View>
                <Ionicons name="chevron-forward" size={24} color={COLORS.text.secondary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Aksi Cepat</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickAction}>
              <Ionicons name="add-circle" size={28} color={COLORS.primary} />
              <Text style={styles.quickActionText}>Tambah Data</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Ionicons name="scale" size={28} color={COLORS.secondary} />
              <Text style={styles.quickActionText}>Penimbangan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Ionicons name="stats-chart" size={28} color={COLORS.info} />
              <Text style={styles.quickActionText}>Laporan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Ionicons name="settings" size={28} color={COLORS.text.secondary} />
              <Text style={styles.quickActionText}>Pengaturan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.text.secondary,
    marginTop: 4,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginTop: 4,
  },
  menuSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 13,
    color: COLORS.text.secondary,
  },
  quickActionsSection: {
    padding: 20,
    paddingTop: 0,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickAction: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 12,
    color: COLORS.text.primary,
    marginTop: 8,
    textAlign: 'center',
  },
});