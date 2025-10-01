import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, ScrollView } from 'react-native';

const Name = () => <Text style={styles.value}>Emilio Pardo</Text>;
const StudentID = () => <Text style={styles.value}>A01644781</Text>;
const Major = () => <Text style={styles.value}>Ingeniería en Tecnologías Computacionales</Text>;
const AboutMe = () => (
  <Text style={styles.value}>
    Hobbies: programar, leer, viajar.{"\n"}
    Último libro: Sapiens.{"\n"}
    Último viaje: Alaska.
  </Text>
);

const Row = ({ label, children }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    {children}
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mi Perfil</Text>

        <Row label="Nombre"><Name /></Row>
        <Row label="Matrícula"><StudentID /></Row>
        <Row label="Carrera"><Major /></Row>
        <Row label="Sobre mí"><AboutMe /></Row>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 16, textAlign: 'center' },
  row: { backgroundColor: '#1C2541', borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  label: { color: '#9FB4FF', fontSize: 13, marginBottom: 6, letterSpacing: 0.5 },
  value: { color: '#FFFFFF', fontSize: 16, lineHeight: 22 },
});
