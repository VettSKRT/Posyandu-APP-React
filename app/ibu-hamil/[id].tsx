// app/ibu-hamil/[id].tsx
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
import { dummyIbuHamil, IbuHamil, PenimbanganIbuHamil } from '../../utils/dummyData';

export default function IbuHamilDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'history' | 'grafik'>('history');

  const ibuHamil = dummyIbuHamil.find((item) => item.id === id);

  if (!ibuHamil) {
    return (
      <View style={styles.container}>
        <Text>Data tidak ditemukan</Text>
      </View>
    );
  }

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    const years = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      return years - 1;
    }
    return years;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const renderHistoryItem = (item: PenimbanganIbuHamil) => (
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
          <Text style={styles.historyLabel}>Usia Kandungan</Text>
          <Text style={styles.historyValue}>{item.usiaKandungan} minggu</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Berat Badan</Text>
          <Text style={styles.historyValue}>{item.beratBadan} kg</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Tinggi Badan</Text>
          <Text style={styles.historyValue}>{item.tinggiBadan} cm</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Lingkar Perut</Text>
          <Text style={styles.historyValue}>{item.lingkarPerut} cm</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Lingkar Lengan</Text>
          <Text style={styles.historyValue}>{item.lingkarLengan} cm</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>Hb</Text>
          <Text style={styles.historyValue}>{item.hb} g/dL</Text>
        </View>
        <View style={styles.historyItem}>
          <Text style={styles.historyLabel}>HPL</Text>
          <Text style={styles.historyValue}>{formatDate(item.hpl)}</Text>
        </View>
      </View>
    </Card>
  );

  const renderGrafik = () => {
    if (ibuHamil.riwayatPenimbangan.length === 0) {
      return (
        <View style={styles.emptyChart}>
          <Ionicons name="bar-chart-outline" size={64} color={COLORS.text.light} />
          <Text style={styles.emptyText}>Belum ada data untuk ditampilkan</Text>
        </View>
      );
    }

    const labels = ibuHamil.riwayatPenimbangan.map(item => 
      item.bulan.substring(0, 3)
    );
    const beratData = ibuHamil.riwayatPenimbangan.map(item => item.beratBadan);
    const lingkarPerutData = ibuHamil.riwayatPenimbangan.map(item => item.lingkarPerut);

    return (
      <View>
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Grafik Berat Badan</Text>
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
              color: (opacity = 1) => `rgba(230, 126, 34, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: COLORS.ibuHamil
              }
            }}
            bezier
            style={styles.chart}
          />
        </Card>

        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Grafik Lingkar Perut</Text>
          <LineChart
            data={{
              labels: labels,
              datasets: [{ data: lingkarPerutData }]
            }}
            width={Dimensions.get('window').width - 64}
            height={220}
            chartConfig={{
              backgroundColor: COLORS.white,
              backgroundGradientFrom: COLORS.white,
              backgroundGradientTo: COLORS.white,
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(155, 89, 182, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
              style: { borderRadius: 16 },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: COLORS.lansia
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
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Ibu Hamil</Text>
        <TouchableOpacity onPress={() => router.push(`/ibu-hamil/form?id=${id}` as any)}>
          <Ionicons name="create-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Ionicons name="woman" size={48} color={COLORS.white} />
          </View>
          <Text style={styles.profileName}>{ibuHamil.namaLengkap}</Text>
          <Text style={styles.profileAge}>{calculateAge(ibuHamil.tanggalLahir)} tahun</Text>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Data Diri</Text>
          <View style={styles.infoGrid}>
            <InfoItem label="Jenis Kelamin" value={ibuHamil.jenisKelamin} />
            <InfoItem label="Tempat Lahir" value={ibuHamil.tempatLahir} />
            <InfoItem label="Tanggal Lahir" value={formatDate(ibuHamil.tanggalLahir)} />
            <InfoItem label="Golongan Darah" value={ibuHamil.golonganDarah} />
          </View>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Detail Alamat</Text>
          <View style={styles.infoGrid}>
            <InfoItem label="Alamat" value={ibuHamil.alamat} fullWidth />
            <InfoItem label="Tipe Warga" value={ibuHamil.tipeWarga} />
            <InfoItem label="RT" value={ibuHamil.rt} />
            <InfoItem label="RW" value={ibuHamil.rw} />
          </View>
        </Card>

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

        <View style={styles.tabContent}>
          {activeTab === 'history' ? (
            ibuHamil.riwayatPenimbangan.length > 0 ? (
              ibuHamil.riwayatPenimbangan.map(renderHistoryItem)
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="clipboard-outline" size={64} color={COLORS.text.light} />
                <Text style={styles.emptyText}>Belum ada riwayat pemeriksaan</Text>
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
    backgroundColor: COLORS.ibuHamil,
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