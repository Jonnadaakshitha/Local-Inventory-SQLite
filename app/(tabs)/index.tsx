import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  // This is "State" - Recruiters look for this!
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Setup React Native Environment', status: 'Done' },
    { id: '2', title: 'Clone Portfolio Project', status: 'In Progress' },
    { id: '3', title: 'Apply to 10 Internships', status: 'To Do' },
    { id: '4', title: 'Master Technical Interview', status: 'To Do' },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hi, I'm Akshitha 👋</Text>
        <Text style={styles.subtitle}>Mobile Developer Intern</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>My Internship Sprint</Text>
        
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.taskText}>{item.title}</Text>
              <View style={[styles.badge, { backgroundColor: item.status === 'Done' ? '#4CAF50' : '#FF9800' }]}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={() => alert('Portfolio Link Coming Soon!')}>
        <Text style={styles.buttonText}>View My Projects</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  header: { padding: 30, backgroundColor: '#6200EE', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  subtitle: { fontSize: 16, color: '#E0E0E0', marginTop: 5 },
  body: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 15, color: '#333' },
  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 3,
  },
  taskText: { fontSize: 15, color: '#444', fontWeight: '500', flex: 1 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8 },
  badgeText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  button: { backgroundColor: '#6200EE', margin: 20, padding: 18, borderRadius: 15, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});