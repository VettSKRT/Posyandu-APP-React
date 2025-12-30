// utils/dummyData.ts
export interface Balita {
  id: string;
  namaLengkap: string;
  jenisKelamin: 'Laki-Laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  namaAyah: string;
  namaIbu: string;
  golonganDarah: 'A' | 'B' | 'AB' | 'O';
  beratLahir: number;
  panjangLahir: number;
  alamat: string;
  tipeWarga: string;
  rt: string;
  rw: string;
  riwayatPenimbangan: PenimbanganBalita[];
}

export interface PenimbanganBalita {
  id: string;
  bulan: string;
  tahun: string;
  tanggalTimbang: string;
  usiaSaatDitimbang: number;
  beratBadan: number;
  statusBeratBadan: string;
  tinggiBadan: number;
  statusTinggiBadan: string;
  lingkarKepala: number;
  lingkarLengan: number;
  statusKehadiran: 'Hadir' | 'Tidak Hadir';
}

export interface Lansia {
  id: string;
  namaLengkap: string;
  jenisKelamin: 'Laki-Laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  golonganDarah: 'A' | 'B' | 'AB' | 'O';
  alamat: string;
  tipeWarga: string;
  rt: string;
  rw: string;
  riwayatPenimbangan: PenimbanganLansia[];
}

export interface PenimbanganLansia {
  id: string;
  bulan: string;
  tahun: string;
  tanggalTimbang: string;
  beratBadan: number;
  tinggiBadan: number;
  tensi: string;
  gulaDarah: number;
  statusKehadiran: 'Hadir' | 'Tidak Hadir';
}

export interface IbuHamil {
  id: string;
  namaLengkap: string;
  jenisKelamin: 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  golonganDarah: 'A' | 'B' | 'AB' | 'O';
  alamat: string;
  tipeWarga: string;
  rt: string;
  rw: string;
  riwayatPenimbangan: PenimbanganIbuHamil[];
}

export interface PenimbanganIbuHamil {
  id: string;
  bulan: string;
  tahun: string;
  tanggalTimbang: string;
  beratBadan: number;
  tinggiBadan: number;
  lingkarPerut: number;
  lingkarLengan: number;
  hpl: string;
  usiaKandungan: number;
  hb: number;
  statusKehadiran: 'Hadir' | 'Tidak Hadir';
}

export const dummyBalita: Balita[] = [
  {
    id: '1',
    namaLengkap: 'Cristiano Ronaldo',
    jenisKelamin: 'Laki-Laki',
    tempatLahir: 'Jakarta',
    tanggalLahir: '2022-03-15',
    namaAyah: 'Budi Santoso',
    namaIbu: 'Siti Aminah',
    golonganDarah: 'A',
    beratLahir: 3.2,
    panjangLahir: 49,
    alamat: 'Jl. Merdeka No. 123',
    tipeWarga: 'Tetap',
    rt: '001',
    rw: '005',
    riwayatPenimbangan: [
      {
        id: 'p1',
        bulan: 'Januari',
        tahun: '2024',
        tanggalTimbang: '2024-01-15',
        usiaSaatDitimbang: 22,
        beratBadan: 11.5,
        statusBeratBadan: 'Normal',
        tinggiBadan: 85,
        statusTinggiBadan: 'Normal',
        lingkarKepala: 47,
        lingkarLengan: 15,
        statusKehadiran: 'Hadir',
      },
      {
        id: 'p2',
        bulan: 'Februari',
        tahun: '2024',
        tanggalTimbang: '2024-02-15',
        usiaSaatDitimbang: 23,
        beratBadan: 11.8,
        statusBeratBadan: 'Normal',
        tinggiBadan: 86,
        statusTinggiBadan: 'Normal',
        lingkarKepala: 47.5,
        lingkarLengan: 15.2,
        statusKehadiran: 'Hadir',
      },
    ],
  },
  {
    id: '2',
    namaLengkap: 'Aura Haya Azka',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Bandung',
    tanggalLahir: '2003-02-15',
    namaAyah: 'Agus Wijaya',
    namaIbu: 'Ratna Sari',
    golonganDarah: 'B',
    beratLahir: 3.0,
    panjangLahir: 48,
    alamat: 'Jl. Sudirman No. 456',
    tipeWarga: 'Tetap',
    rt: '002',
    rw: '005',
    riwayatPenimbangan: [],
  },
  {
    id: '3',
    namaLengkap: 'Putri Wulandari',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Bandung',
    tanggalLahir: '2023-01-20',
    namaAyah: 'Agus Wijaya',
    namaIbu: 'Ratna Sari',
    golonganDarah: 'B',
    beratLahir: 3.0,
    panjangLahir: 48,
    alamat: 'Jl. Sudirman No. 456',
    tipeWarga: 'Tetap',
    rt: '002',
    rw: '005',
    riwayatPenimbangan: [],
  },
];

export const dummyLansia: Lansia[] = [
  {
    id: '1',
    namaLengkap: 'Haji Abdullah',
    jenisKelamin: 'Laki-Laki',
    tempatLahir: 'Surabaya',
    tanggalLahir: '1955-05-10',
    golonganDarah: 'O',
    alamat: 'Jl. Veteran No. 78',
    tipeWarga: 'Tetap',
    rt: '003',
    rw: '005',
    riwayatPenimbangan: [
      {
        id: 'l1',
        bulan: 'Januari',
        tahun: '2024',
        tanggalTimbang: '2024-01-20',
        beratBadan: 65,
        tinggiBadan: 165,
        tensi: '120/80',
        gulaDarah: 95,
        statusKehadiran: 'Hadir',
      },
    ],
  },
];

export const dummyIbuHamil: IbuHamil[] = [
  {
    id: '1',
    namaLengkap: 'Dewi Lestari',
    jenisKelamin: 'Perempuan',
    tempatLahir: 'Jakarta',
    tanggalLahir: '1990-08-15',
    golonganDarah: 'AB',
    alamat: 'Jl. Kenanga No. 90',
    tipeWarga: 'Tetap',
    rt: '004',
    rw: '005',
    riwayatPenimbangan: [
      {
        id: 'i1',
        bulan: 'Januari',
        tahun: '2024',
        tanggalTimbang: '2024-01-25',
        beratBadan: 58,
        tinggiBadan: 160,
        lingkarPerut: 85,
        lingkarLengan: 26,
        hpl: '2024-05-15',
        usiaKandungan: 20,
        hb: 11.5,
        statusKehadiran: 'Hadir',
      },
    ],
  },
];