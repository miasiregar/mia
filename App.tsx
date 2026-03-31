import { StyleSheet, Text, View, Image } from 'react-native'; // 1. Tambahkan 'Image' di sini

export default function App() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.textIdentitas}>
        Halo, saya Mia Rizki Aminarti - 2405102085
      </Text>

      {/* 2. Tambahkan komponen Image di bawah Text */}
      <Image 
  source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
  style={styles.gambarMaimun} 
/>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFB6C1', // Pink Muda
    alignItems: 'center',
    justifyContent: 'center',
  },
  textIdentitas: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20, // Memberi jarak antara teks dan gambar
  },
  // 3. Atur ukuran gambar di sini (Wajib!)
  gambarMaimun: {
    width: 300,
    height: 200,
    borderRadius: 15, // Membuat sudut gambar agak bulat agar cantik
    borderWidth: 2,
    borderColor: '#fff',
  },
});