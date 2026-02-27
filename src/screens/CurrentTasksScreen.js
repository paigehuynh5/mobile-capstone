import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Pressable } from 'react-native';
import { useFocusEffect, useRoute, useNavigation } from '@react-navigation/native';

export default function CurrentTasksScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const [tasks, setTasks] = useState([]);

  // Handle a newly added task passed from AddTaskScreen
  useEffect(() => {
    const incoming = route.params?.add;
    if (incoming) {
      setTasks(prev => {
        const already = prev.some(t => t.id === incoming.id);
        return already ? prev : [incoming, ...prev];
      });
    }
  }, [route.params?.add?.id]); // use id as the stable signal for new item

  // Optionally handle returning tasks from PastTasks (round-trip)
  useFocusEffect(
    useCallback(() => {
      const returned = route.params?.returnedFromPast;
      if (returned) {
        setTasks(prev => {
          const exists = prev.some(t => t.id === returned.id);
          return exists ? prev : [returned, ...prev];
        });
        // Clear the one-time param
        navigation.setParams({ returnedFromPast: undefined });
      }
    }, [route.params?.returnedFromPast, navigation])
  );

  const markDone = (task) => {
    // Remove locally
    setTasks(prev => prev.filter(t => t.id !== task.id));
    // Send to PastTasks
    navigation.navigate('PastTasks', { fromCurrent: { ...task, status: 'past' } });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        {item.dueDate ? <Text style={styles.meta}>Due: {item.dueDate}</Text> : null}
        {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
      </View>
      <Pressable style={styles.doneBtn} onPress={() => markDone(item)}>
        <Text style={styles.doneBtnText}>Done</Text>
      </Pressable>
    </View>
  );

  const empty = useMemo(() => (
    <View style={styles.emptyWrap}>
      <Text style={styles.emptyText}>No current tasks yet.</Text>
      <View style={{ height: 8 }} />
      <Button title="Add Task" onPress={() => navigation.navigate('AddTask')} />
    </View>
  ), [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={empty}
        contentContainerStyle={tasks.length === 0 && { flex: 1, justifyContent: 'center' }}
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
    backgroundColor: '#f7f7f7',
    borderWidth: 1,
    borderColor: '#e3e3e3',
    alignItems: 'center'
  },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { marginTop: 2, color: '#666' },
  desc: { marginTop: 6, color: '#333' },
  doneBtn: {
    marginLeft: 12,
    backgroundColor: '#28a745',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8
  },
  doneBtnText: { color: '#fff', fontWeight: '600' },
  emptyWrap: { alignItems: 'center' },
  emptyText: { color: '#666' },
});
