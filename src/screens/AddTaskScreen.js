import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function AddTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState(''); // e.g., 2026-03-01
  const [description, setDescription] = useState('');

  const onSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a task title.');
      return;
    }

    const newTask = {
      id: String(Date.now()),
      title: title.trim(),
      dueDate: dueDate.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      status: 'current',
    };

    // Navigate directly to the nested CurrentTasks screen and pass the new task
    navigation.navigate('Tasks', {
      screen: 'CurrentTasks',
      params: { add: newTask },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add a New Task</Text>

      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Finish marketing brief"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Due Date (optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        value={dueDate}
        onChangeText={setDueDate}
      />

      <Text style={styles.label}>Description (optional)</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Notes, links, etc."
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={{ height: 12 }} />
      <Button title="Save Task" onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '500', marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#fff'
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
});