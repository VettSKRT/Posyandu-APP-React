// app/ibu-hamil/penimbangan/index.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS } from '../../../constants/Colors';
import { Card } from '../../../components/Card';
import { dummyIbuHamil, IbuHamil } from '../../../utils/dummyData';

export default function PenimbanganIbuHamilListScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [ibuHamilData] = useState<IbuHamil[]>(dummyIbuHamil);

  const filteredData = ibuHamilData.filter((item) =>
    item.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    return today.getFullYear() - birth.getFullYear();
  };

  const getUsiaKandungan = (item: IbuHamil) => {
    if (item.riwayatPenimbangan && item.riwayatPenimbangan.length > 0) {
      const latest = item.riwayatPenimbangan[item.riwayatPenimbangan.length - 1];
      return `${latest.usiaKandungan} minggu`;
    }
    return '-';
  };

  const getLatestCheckup = (item: IbuHamil) => {
    if (item.riwayatPenimbangan.length === 0) {
      return 'Belum pernah diperiksa';
    }
    const latest = item.riwayatPenimbangan[item.riwayatPenimbangan.length - 1];
    return `${latest.bulan} ${latest.tahun}`;
  };

  const renderIbuHamilCard = ({ item }: { item: IbuHamil }) => (
    <Card onPress={() => router.push(`/ibu-hamil/penimbangan/form?ibuHamilId=${item.id}` as any)}>
      <View style={styles.cardHeader}>
        <View style={styles.avatarContainer}>
          <Ionicons name="woman" size={32} color={COLORS.white} />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.name}>{item.namaLengkap}</Text>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={14} color={COLORS.text.secondary} />
            <Text style={styles.infoText}>{calculateAge(item.tanggalLahir)} tahun</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={14} color={COLORS.text.secondary} />
            <Text style={styles.infoText}>RT {item.rt} / RW {item.rw}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={24} color={COLORS.text.secondary} />
      </View>
      
      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Usia Kandungan</Text>
          <Text style={styles.footerValue}>{getUsiaKandungan(item)}</Text>
        </View>
        <View style={styles.footerDivider} />
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Pemeriksaan Terakhir</Text>
          <Text style={styles.footerValue}>{getLatestCheckup(item)}</Text>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pemeriksaan Ibu Hamil</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.infoBanner}>
        <Ionicons name="information-circle" size={24} color={COLORS.info} />
        <Text style={styles.infoBannerText}>
          Pilih ibu hamil untuk melakukan pemeriksaan atau update data pemeriksaan
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.text.secondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari nama ibu hamil..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.text.light}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={COLORS.text.secondary} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderIbuHamilCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="medical-outline" size={64} color={COLORS.text.light} />
            <Text style={styles.emptyText}>Tidak ada data ibu hamil</Text>
            <Text style={styles.emptySubtext}>Tambahkan data ibu hamil terlebih dahulu</Text>
          </View>
        }
      />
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
    padding: 16,
    backgroundColor: COLORS.white,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.info + '15',
    margin: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 12,
    gap: 12,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.info,
    lineHeight: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    color: COLORS.text.primary,
  },
  listContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.ibuHamil,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
  },
  infoText: {
    fontSize: 13,
    color: COLORS.text.secondary,
  },
  cardFooter: {
    flexDirection: 'row',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerItem: {
    flex: 1,
  },
  footerLabel: {
    fontSize: 11,
    color: COLORS.text.secondary,
    marginBottom: 2,
  },
  footerValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  footerDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.secondary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.text.light,
    marginTop: 4,
  },
});