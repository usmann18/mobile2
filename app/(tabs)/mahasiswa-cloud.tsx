/**
 * mahasiswa-cloud.tsx
 * CRUD Mahasiswa Supabase
 * SUDAH DITAMBAH FITUR TAMBAH DATA
 */

import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { supabase } from "@/lib/supabase";

type MahasiswaRow = {
  id: string;
  nim: string;
  nama: string;
  prodi: string;
  kelas: string | null;
};

export default function MahasiswaCloudScreen() {
  const [rows, setRows] = useState<MahasiswaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [prodi, setProdi] = useState("");
  const [kelas, setKelas] = useState("");

  const [saving, setSaving] = useState(false);

  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isNarrow = width < 420;

  const loadData = useCallback(async () => {
    if (!supabase) return;

    const { data } = await supabase
      .from("mahasiswa")
      .select("*")
      .order("nim", { ascending: true });

    setRows(data || []);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const openModal = () => {
    setNim("");
    setNama("");
    setProdi("");
    setKelas("");
    setModalVisible(true);
  };

  const saveData = async () => {
    if (!nim || !nama || !prodi) {
      Alert.alert("Perhatian", "NIM, Nama, Prodi wajib diisi");
      return;
    }

    setSaving(true);

    const { error } = await supabase!.from("mahasiswa").insert({
      nim,
      nama,
      prodi,
      kelas: kelas || null,
    });

    setSaving(false);

    if (error) {
      Alert.alert("Gagal", error.message);
      return;
    }

    setModalVisible(false);
    loadData();
  };

  const hapusData = (id: string) => {
    Alert.alert("Hapus", "Yakin hapus data?", [
      { text: "Batal" },
      {
        text: "Hapus",
        onPress: async () => {
          await supabase!.from("mahasiswa").delete().eq("id", id);
          loadData();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{
          padding: 18,
          paddingBottom: 30 + insets.bottom,
        }}
      >
        <Text style={styles.title}>Data Mahasiswa</Text>

        <Pressable style={styles.btnTambah} onPress={openModal}>
          <Text style={styles.btnTambahText}>+ Tambah Mahasiswa</Text>
        </Pressable>

        {loading ? (
          <ActivityIndicator size="large" />
        ) : rows.length === 0 ? (
          <Text>Belum ada data</Text>
        ) : isNarrow ? (
          rows.map((m) => (
            <View key={m.id} style={styles.card}>
              <Text style={styles.nama}>{m.nama}</Text>
              <Text>{m.nim}</Text>
              <Text>{m.prodi}</Text>
              <Text>{m.kelas || "-"}</Text>

              <TouchableOpacity
                style={styles.btnHapus}
                onPress={() => hapusData(m.id)}
              >
                <Text style={styles.textPutih}>Hapus</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          rows.map((m) => (
            <View key={m.id} style={styles.row}>
              <Text style={styles.cell}>{m.nim}</Text>
              <Text style={styles.cell}>{m.nama}</Text>
              <Text style={styles.cell}>{m.prodi}</Text>

              <View style={styles.cellAksi}>
                <TouchableOpacity
                  style={styles.btnHapus}
                  onPress={() => hapusData(m.id)}
                >
                  <Text style={styles.textPutih}>Hapus</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* MODAL TAMBAH */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Tambah Mahasiswa</Text>

            <TextInput
              placeholder="NIM"
              style={styles.input}
              value={nim}
              onChangeText={setNim}
            />

            <TextInput
              placeholder="Nama"
              style={styles.input}
              value={nama}
              onChangeText={setNama}
            />

            <TextInput
              placeholder="Prodi"
              style={styles.input}
              value={prodi}
              onChangeText={setProdi}
            />

            <TextInput
              placeholder="Kelas"
              style={styles.input}
              value={kelas}
              onChangeText={setKelas}
            />

            <View style={styles.modalAction}>
              <Pressable
                style={styles.btnBatal}
                onPress={() => setModalVisible(false)}
              >
                <Text>Batal</Text>
              </Pressable>

              <Pressable style={styles.btnSimpan} onPress={saveData}>
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.textPutih}>Simpan</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 18,
  },

  btnTambah: {
    backgroundColor: "#0a7ea4",
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },

  btnTambahText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },

  nama: {
    fontWeight: "bold",
    fontSize: 16,
  },

  row: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
  },

  cell: {
    flex: 1,
  },

  cellAksi: {
    justifyContent: "center",
  },

  btnHapus: {
    backgroundColor: "#e53935",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 10,
  },

  textPutih: {
    color: "#fff",
    fontWeight: "bold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,.4)",
    justifyContent: "flex-end",
  },

  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  modalAction: {
    flexDirection: "row",
    gap: 10,
  },

  btnBatal: {
    flex: 1,
    backgroundColor: "#ddd",
    padding: 14,
    alignItems: "center",
    borderRadius: 8,
  },

  btnSimpan: {
    flex: 1,
    backgroundColor: "#0a7ea4",
    padding: 14,
    alignItems: "center",
    borderRadius: 8,
  },
});