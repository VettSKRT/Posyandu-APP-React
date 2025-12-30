// app/lansia/form.tsx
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
import { COLORS } from '../../constants/Colors';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

export default function LansiaFormScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const isEdit = !!id;

  const [namaLengkap, setNamaLengkap] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState<'Laki-Laki' | 'Perempuan'>('Laki-Laki');
  const [tempatLahir, setTempatLahir] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState(new Date(1960, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [golonganDarah, setGolonganDarah] = useState<'A' | 'B' | 'AB' | 'O'>('A');
  const [alamat, setAlamat] = useState('');
  const [tipeWarga, setTipeWarga] = useState('Tetap');
  const [rt, setRt] = useState('');
  const [rw, setRw] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setTanggalLahir(selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Form',
      'Apakah Anda yakin ingin mereset semua data?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setNamaLengkap('');
            setJenisKelamin('Laki-Laki');
            setTempatLahir('');
            setTanggalLahir(new Date(1960, 0, 1));
            setGolonganDarah('A');
            setAlamat('');
            setTipeWarga('Tetap');
            setRt('');
            setRw('');
          }
        }
      ]
    );
  };

  const handleSubmit = () => {
    if (!namaLengkap.trim()) {
      Alert.alert('Error', 'Nama lengkap harus diisi');
      return;
    }
    if (!tempatLahir.trim()) {
      Alert.alert('Error', 'Tempat lahir harus diisi');
      return;
    }
    if (!alamat.trim() || !rt.trim() || !rw.trim()) {
      Alert.alert('Error', 'Alamat harus diisi lengkap');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Berhasil',
        `Data lansia berhasil ${isEdit ? 'diperbarui' : 'disimpan'}`,
        [{ text: 'OK', onPress: () => router.back() }]
      );
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEdit ? 'Edit Data Lansia' : 'Tambah Data Lansia'}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Data Diri</Text>
          
          <Input
            label="Nama Lengkap *"
            value={namaLengkap}
            onChangeText={setNamaLengkap}
            placeholder="Masukkan nama lengkap"
          />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Jenis Kelamin *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={jenisKelamin}
                onValueChange={(value) => setJenisKelamin(value)}
                style={styles.picker}
              >
                <Picker.Item label="Laki-Laki" value="Laki-Laki" />
                <Picker.Item label="Perempuan" value="Perempuan" />
              </Picker>
            </View>
          </View>

          <Input
            label="Tempat Lahir *"
            value={tempatLahir}
            onChangeText={setTempatLahir}
            placeholder="Masukkan tempat lahir"
          />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Tanggal Lahir *</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={COLORS.text.secondary} />
              <Text style={styles.dateText}>{formatDate(tanggalLahir)}</Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={tanggalLahir}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}

          <View style={styles.formGroup}>
            <Text style={styles.label}>Golongan Darah *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={golonganDarah}
                onValueChange={(value) => setGolonganDarah(value)}
                style={styles.picker}
              >
                <Picker.Item label="A" value="A" />
                <Picker.Item label="B" value="B" />
                <Picker.Item label="AB" value="AB" />
                <Picker.Item label="O" value="O" />
              </Picker>
            </View>
          </View>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Detail Alamat</Text>
          
          <Input
            label="Alamat *"
            value={alamat}
            onChangeText={setAlamat}
            placeholder="Masukkan alamat lengkap"
            multiline
          />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Tipe Warga *</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={tipeWarga}
                onValueChange={(value) => setTipeWarga(value)}
                style={styles.picker}
              >
                <Picker.Item label="Tetap" value="Tetap" />
                <Picker.Item label="Tidak Tetap" value="Tidak Tetap" />
              </Picker>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Input
                label="RT *"
                value={rt}
                onChangeText={setRt}
                placeholder="001"
                keyboardType="number-pad"
              />
            </View>
            <View style={styles.halfWidth}>
              <Input
                label="RW *"
                value={rw}
                onChangeText={setRw}
                placeholder="005"
                keyboardType="number-pad"
              />
            </View>
          </View>
        </Card>

        <View style={styles.actionButtons}>
          <Button
            title={isEdit ? 'Update Data' : 'Simpan Data'}
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitButton}
          />
          <Button
            title="Reset Form"
            onPress={handleReset}
            variant="outline"
            disabled={loading}
          />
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
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  actionButtons: {
    padding: 16,
    paddingTop: 8,
  },
  submitButton: {
    marginBottom: 8,
  },
});