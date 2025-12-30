// app/ibu-hamil/penimbangan/form.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { COLORS } from '../../../constants/Colors';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { dummyIbuHamil } from '../../../utils/dummyData';

export default function PenimbanganIbuHamilFormScreen() {
  const { ibuHamilId } = useLocalSearchParams();
  const router = useRouter();

  const selectedIbuHamil = dummyIbuHamil.find(item => item.id === ibuHamilId);

  const [bulan, setBulan] = useState('Januari');
  const [tahun, setTahun] = useState(new Date().getFullYear().toString());
  const [tanggalTimbang, setTanggalTimbang] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [statusKehadiran, setStatusKehadiran] = useState<'Hadir' | 'Tidak Hadir'>('Hadir');
  const [beratBadan, setBeratBadan] = useState('');
  const [tinggiBadan, setTinggiBadan] = useState('');
  const [lingkarPerut, setLingkarPerut] = useState('');
  const [lingkarLengan, setLingkarLengan] = useState('');
  const [hpl, setHpl] = useState(new Date());
  const [showHplPicker, setShowHplPicker] = useState(false);
  const [usiaKandungan, setUsiaKandungan] = useState('');
  const [hb, setHb] = useState('');

  const [loading, setLoading] = useState(false);

  const bulanList = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const tahunList = Array.from({ length: 5 }, (_, i) => 
    (new Date().getFullYear() - 2 + i).toString()
  );

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setTanggalTimbang(selectedDate);
    }
  };

  const handleHplChange = (event: any, selectedDate?: Date) => {
    setShowHplPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setHpl(selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    return today.getFullYear() - birth.getFullYear();
  };

  const handleSubmit = () => {
    if (statusKehadiran === 'Hadir') {
      if (!beratBadan || !tinggiBadan || !lingkarPerut || !lingkarLengan || !usiaKandungan || !hb) {
        Alert.alert('Error', 'Semua data pemeriksaan harus diisi');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Berhasil',
        'Data pemeriksaan berhasil disimpan',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    }, 1000);
  };

  if (!selectedIbuHamil) {
    return (
      <View style={styles.container}>
        <Text>Data ibu hamil tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Input Pemeriksaan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Periode Pemeriksaan</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Bulan *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={bulan}
                onValueChange={(value) => setBulan(value)}
                style={styles.picker}
              >
                {bulanList.map((month) => (
                  <Picker.Item key={month} label={month} value={month} />
                ))}
              </Picker>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Tahun *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={tahun}
                onValueChange={(value) => setTahun(value)}
                style={styles.picker}
              >
                {tahunList.map((year) => (
                  <Picker.Item key={year} label={year} value={year} />
                ))}
              </Picker>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Tanggal Pemeriksaan *</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={COLORS.text.secondary} />
              <Text style={styles.dateText}>{formatDate(tanggalTimbang)}</Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={tanggalTimbang}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Data Ibu Hamil</Text>
          
          <View style={styles.ibuHamilInfo}>
            <View style={styles.avatarSmall}>
              <Ionicons name="woman" size={24} color={COLORS.white} />
            </View>
            <View style={styles.ibuHamilDetails}>
              <Text style={styles.ibuHamilName}>{selectedIbuHamil.namaLengkap}</Text>
              <View style={styles.detailGrid}>
                <DetailItem label="Usia" value={`${calculateAge(selectedIbuHamil.tanggalLahir)} tahun`} />
                <DetailItem label="Gol. Darah" value={selectedIbuHamil.golonganDarah} />
                <DetailItem label="Alamat" value={selectedIbuHamil.alamat} fullWidth />
              </View>
            </View>
          </View>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Status Kehadiran & Hasil Pemeriksaan</Text>
          
          <View style={styles.formGroup}>
            <Text style={styles.label}>Status Kehadiran *</Text>
            <View style={styles.radioGroup}>
              <TouchableOpacity
                style={[
                  styles.radioButton,
                  statusKehadiran === 'Hadir' && styles.radioButtonActive
                ]}
                onPress={() => setStatusKehadiran('Hadir')}
              >
                <Ionicons 
                  name={statusKehadiran === 'Hadir' ? 'checkmark-circle' : 'ellipse-outline'} 
                  size={24} 
                  color={statusKehadiran === 'Hadir' ? COLORS.success : COLORS.text.secondary} 
                />
                <Text style={[
                  styles.radioText,
                  statusKehadiran === 'Hadir' && styles.radioTextActive
                ]}>
                  Hadir
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.radioButton,
                  statusKehadiran === 'Tidak Hadir' && styles.radioButtonActive
                ]}
                onPress={() => setStatusKehadiran('Tidak Hadir')}
              >
                <Ionicons 
                  name={statusKehadiran === 'Tidak Hadir' ? 'checkmark-circle' : 'ellipse-outline'} 
                  size={24} 
                  color={statusKehadiran === 'Tidak Hadir' ? COLORS.error : COLORS.text.secondary} 
                />
                <Text style={[
                  styles.radioText,
                  statusKehadiran === 'Tidak Hadir' && styles.radioTextActive
                ]}>
                  Tidak Hadir
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {statusKehadiran === 'Hadir' && (
            <>
              <Input
                label="Berat Badan (kg) *"
                value={beratBadan}
                onChangeText={setBeratBadan}
                placeholder="Contoh: 58"
                keyboardType="decimal-pad"
              />

              <Input
                label="Tinggi Badan (cm) *"
                value={tinggiBadan}
                onChangeText={setTinggiBadan}
                placeholder="Contoh: 160"
                keyboardType="number-pad"
              />

              <Input
                label="Lingkar Perut (cm) *"
                value={lingkarPerut}
                onChangeText={setLingkarPerut}
                placeholder="Contoh: 85"
                keyboardType="number-pad"
              />

              <Input
                label="Lingkar Lengan (cm) *"
                value={lingkarLengan}
                onChangeText={setLingkarLengan}
                placeholder="Contoh: 26"
                keyboardType="number-pad"
              />

              <View style={styles.formGroup}>
                <Text style={styles.label}>HPL (Hari Perkiraan Lahir) *</Text>
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowHplPicker(true)}
                >
                  <Ionicons name="calendar-outline" size={20} color={COLORS.text.secondary} />
                  <Text style={styles.dateText}>{formatDate(hpl)}</Text>
                </TouchableOpacity>
              </View>

              {showHplPicker && (
                <DateTimePicker
                  value={hpl}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={handleHplChange}
                  minimumDate={new Date()}
                />
              )}

              <Input
                label="Usia Kandungan (minggu) *"
                value={usiaKandungan}
                onChangeText={setUsiaKandungan}
                placeholder="Contoh: 20"
                keyboardType="number-pad"
              />

              <Input
                label="Hb (Hemoglobin - g/dL) *"
                value={hb}
                onChangeText={setHb}
                placeholder="Contoh: 11.5"
                keyboardType="decimal-pad"
              />
            </>
          )}
        </Card>

        <View style={styles.actionButtons}>
          <Button
            title="Simpan Data Pemeriksaan"
            onPress={handleSubmit}
            loading={loading}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const DetailItem = ({ label, value, fullWidth = false }: { label: string; value: string; fullWidth?: boolean }) => (
  <View style={[styles.detailItem, fullWidth && styles.detailItemFull]}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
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
  section: {
    margin: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  dateText: {
    fontSize: 15,
    color: COLORS.text.primary,
  },
  ibuHamilInfo: {
    flexDirection: 'row',
    gap: 12,
  },
  avatarSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.ibuHamil,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ibuHamilDetails: {
    flex: 1,
  },
  ibuHamilName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detailItem: {
    width: '47%',
    marginBottom: 8,
  },
  detailItemFull: {
    width: '100%',
  },
  detailLabel: {
    fontSize: 11,
    color: COLORS.text.secondary,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  radioGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  radioButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 12,
    gap: 8,
  },
  radioButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  radioText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text.secondary,
  },
  radioTextActive: {
    color: COLORS.text.primary,
  },
  actionButtons: {
    padding: 16,
    paddingTop: 8,
  },
});