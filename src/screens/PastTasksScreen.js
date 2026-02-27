import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';

export default function PastTasksScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [pastTasks, setPastTasks] = useState([]);

  // Receive a completed task from CurrentTasks and append
  useFocusEffect(
    useCallback(() => {
      const incoming = route.params?.fromCurrent;
      if (incoming) {
        setPastTasks(prev => {
          const exists = prev.some(t => t.id === incoming.id);
          return exists ? prev : [incoming, ...prev];
        });
        // Clear the one-time param
        navigation.setParams({ fromCurrent: undefined });
      }
    }, [route.params?.fromCurrent, navigation])
  );

  const moveBackToCurrent = (task) => {
    // Remove locally
    setPastTasks(prev => prev.filter(t => t.id !== task.id));
    // Navigate back to CurrentTasks and pass it back
    navigation.navigate('CurrentTasks', { returnedFromPast: { ...task, status: 'current' } });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        {item.dueDate ? <Text style={styles.meta}>Was due: {item.dueDate}</Text> : null}
        {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
      </View>
      <Pressable style={styles.restoreBtn} onPress={() => moveBackToCurrent(item)}>
        <Text style={styles.restoreBtnText}>Restore</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pastTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>No past tasks yet.</Text>
          </View>
        }
        contentContainerStyle={pastTasks.length === 0 && { flex: 1, justifyContent: 'center' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  card: {
    flexDirection: 'row',
    padding: 12,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: '#f1f1f1',
    borderWidth: 1,
    borderColor: '#e3e3e3',
    alignItems: 'center'
  },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { marginTop: 2, color: '#666' },
  desc: { marginTop: 6, color: '#333' },
  restoreBtn: {
    marginLeft: 12,
    backgroundColor: '#007bff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8
  },
  restoreBtnText: { color: '#fff', fontWeight: '600' },
  emptyWrap: { alignItems: 'center' },
  emptyText: { color: '#666' },
});