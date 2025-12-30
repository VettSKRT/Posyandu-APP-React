import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { COLORS } from '../../constants/Colors';
import { Card } from '../../components/Card';
import { dummyBalita, Balita, PenimbanganBalita } from '../../utils/dummyData';

export default function BalitaDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'history' | 'grafik'>('history');

  // Find balita data
  const balita = dummyBalita.find((item) => item.id === id);

  if (!balita) {
    return (
      <View style={styles.container}>
        <Text>Data tidak ditemukan</Text>
      </View>
    );
  }

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + 
                   (today.getMonth() - birth.getMonth());
    
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    if (years > 0) {
      return `${years} tahun ${remainingMonths} bulan`;
    }
    return `${remainingMonths} bulan`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const renderHistoryItem = (item: PenimbanganBalita) => (
    <Card key={item.id} style={styles.historyCard}>
      <View style={styles.historyHeader}>
        <View>
          <Text style={styles.historyMonth}>{item.bulan} {item.tahun}</Text>
          <Text style={styles.historyDate}>{formatDate(item.tanggalTimbang)}</Text>
        </View>
        <View style={[
          styles.statusBadge,
          { backgroundColor: item.statusKehadiran === 'Hadir' ? COLORS.success + '20' : COLORS.error + '20' }
        ]}>
          <Text style={[
            styles.statusText,
            { color: item.statusKehadiran === 'Hadir' ? COLORS.success : COLORS.error }
          ]}>
            {item.statusKehadiran}
          </Text>
        </View>
      </View>

      <View style={styles.historyGrid}>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Usia</Text>
          <Text style={styles.historyValue}>{item.usiaSaatDitimbang} bulan</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Berat Badan</Text>
          <Text style={styles.historyValue}>{item.beratBadan} kg</Text>
          <Text style={styles.historyStatus}>{item.statusBeratBadan}</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Tinggi Badan</Text>
          <Text style={styles.historyValue}>{item.tinggiBadan} cm</Text>
          <Text style={styles.historyStatus}>{item.statusTinggiBadan}</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Lingkar Kepala</Text>
          <Text style={styles.historyValue}>{item.lingkarKepala} cm</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Lingkar Lengan</Text>
          <Text style={styles.historyValue}>{item.lingkarLengan} cm</Text>
        </View>
      </View>
    </Card>
  );

  const renderGrafik = () => {
    if (balita.riwayatPenimbangan.length === 0) {
      return (
        <View style={styles.emptyChart}>
          <Ionicons name="bar-chart-outline" size={64} color={COLORS.text.light} />
          <Text style={styles.emptyText}>Belum ada data untuk ditampilkan</Text>
        </View>
      );
    }

    const labels = balita.riwayatPenimbangan.map(item => 
      item.bulan.substring(0, 3)
    );
    const beratData = balita.riwayatPenimbangan.map(item => item.beratBadan);
    const tinggiData = balita.riwayatPenimbangan.map(item => item.tinggiBadan);

    return (
      <View>
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Grafik Pertumbuhan Berat Badan</Text>
          <LineChart
            data={{
              labels: labels,
              datasets: [{ data: beratData }]
            }}
            width={Dimensions.get('window').width - 64}
            height={220}
            chartConfig={{
              backgroundColor: COLORS.white,
              backgroundGradientFrom: COLORS.white,
              backgroundGradientTo: COLORS.white,
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(74, 144, 226, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: COLORS.primary
              }
            }}
            bezier
            style={styles.chart}
          />
        </Card>

        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Grafik Pertumbuhan Tinggi Badan</Text>
          <LineChart
            data={{
              labels: labels,
              datasets: [{ data: tinggiData }]
            }}
            width={Dimensions.get('window').width - 64}
            height={220}
            chartConfig={{
              backgroundColor: COLORS.white,
              backgroundGradientFrom: COLORS.white,
              backgroundGradientTo: COLORS.white,
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(80, 200, 120, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: COLORS.secondary
              }
            }}
            bezier
            style={styles.chart}
          />
        </Card>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Balita</Text>
        <TouchableOpacity onPress={() => router.push(`/balita/form?id=${id}` as any)}>
          <Ionicons name="create-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Card style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Ionicons 
              name={balita.jenisKelamin === 'Laki-Laki' ? 'male' : 'female'} 
              size={48} 
              color={COLORS.white} 
            />
          </View>
          <Text style={styles.profileName}>{balita.namaLengkap}</Text>
          <Text style={styles.profileAge}>{calculateAge(balita.tanggalLahir)}</Text>
        </Card>

        {/* Data Diri */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Data Diri Dasar</Text>
          <View style={styles.infoGrid}>
            <InfoItem label="Jenis Kelamin" value={balita.jenisKelamin} />
            <InfoItem label="Tempat Lahir" value={balita.tempatLahir} />
            <InfoItem label="Tanggal Lahir" value={formatDate(balita.tanggalLahir)} />
            <InfoItem label="Golongan Darah" value={balita.golonganDarah} />
          </View>
        </Card>

        {/* Data Keluarga */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Data Keluarga & Kelahiran</Text>
          <View style={styles.infoGrid}>
            <InfoItem label="Nama Ayah" value={balita.namaAyah} />
            <InfoItem label="Nama Ibu" value={balita.namaIbu} />
            <InfoItem label="Berat Lahir" value={`${balita.beratLahir} kg`} />
            <InfoItem label="Panjang Lahir" value={`${balita.panjangLahir} cm`} />
          </View>
        </Card>

        {/* Alamat */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Detail Alamat</Text>
          <View style={styles.infoGrid}>
            <InfoItem label="Alamat" value={balita.alamat} fullWidth />
            <InfoItem label="Tipe Warga" value={balita.tipeWarga} />
            <InfoItem label="RT" value={balita.rt} />
            <InfoItem label="RW" value={balita.rw} />
          </View>
        </Card>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'history' && styles.activeTab]}
            onPress={() => setActiveTab('history')}
          >
            <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
              History
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'grafik' && styles.activeTab]}
            onPress={() => setActiveTab('grafik')}
          >
            <Text style={[styles.tabText, activeTab === 'grafik' && styles.activeTabText]}>
              Grafik
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'history' ? (
            balita.riwayatPenimbangan.length > 0 ? (
              balita.riwayatPenimbangan.map(renderHistoryItem)
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="clipboard-outline" size={64} color={COLORS.text.light} />
                <Text style={styles.emptyText}>Belum ada riwayat penimbangan</Text>
              </View>
            )
          ) : (
            renderGrafik()
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const InfoItem = ({ label, value, fullWidth = false }: { label: string; value: string; fullWidth?: boolean }) => (
  <View style={[styles.infoItem, fullWidth && styles.infoItemFull]}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  profileCard: {
    margin: 16,
    marginBottom: 8,
    alignItems: 'center',
  },
  avatarLarge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.balita,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  profileAge: {
    fontSize: 16,
    color: COLORS.text.secondary,
  },
  section: {
    margin: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  infoItem: {
    width: '47%',
  },
  infoItemFull: {
    width: '100%',
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.secondary,
  },
  activeTabText: {
    color: COLORS.white,
  },
  tabContent: {
    padding: 16,
    paddingTop: 8,
  },
  historyCard: {
    marginBottom: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  historyMonth: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  historyDate: {
    fontSize: 13,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  historyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  historyItem: {
    width: '47%',
  },
  historyLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 4,
  },
  historyValue: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  historyStatus: {
    fontSize: 12,
    color: COLORS.success,
    marginTop: 2,
  },
  chartCard: {
    marginBottom: 12,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 12,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyChart: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.text.secondary,
    marginTop: 16,
  },
});