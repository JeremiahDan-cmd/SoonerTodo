import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Modal,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  // Addingg a new task to the list
  const addTask = () => {
    if (taskText.trim() === '') {
      return;
    }

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now().toString(),
        title: taskText.trim(),
      },
    ]);

    setTaskText('');
    setModalVisible(false);
  };

  // Removing a task from the list
  const deleteTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  };

  const closeModal = () => {
    setTaskText('');
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* University of Oklahoma header */}
      <View style={styles.header}>
        <Image
          source={require('./assets/ou-logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="University of Oklahoma logo"
        />

        <Text style={styles.title}>Sooner To-Do</Text>
        <Text style={styles.subtitle}>
          Stay organized. Stay ahead.
        </Text>
      </View>

      {/* Task list */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>My Tasks</Text>

        <Text style={styles.taskCount}>
          {tasks.length} pending tasks
        </Text>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <Text style={styles.taskText}>
                {item.title}
              </Text>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteTask(item.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No tasks yet. Add a task to get started!
            </Text>
          }
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.buttonText}>
            + Add New Task
          </Text>
        </TouchableOpacity>
      </View>

      {/* Modal for entering a new task */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <KeyboardAvoidingView
          style={styles.modalBackground}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Add New Task
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your task"
              placeholderTextColor="#666666"
              value={taskText}
              onChangeText={setTaskText}
              maxLength={150}
            />

            <TouchableOpacity
              style={styles.addButton}
              onPress={addTask}
            >
              <Text style={styles.buttonText}>
                Add Task
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={closeModal}
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF9F0',
  },
  header: {
    backgroundColor: '#841617',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 25,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 15,
    color: '#FDF9F0',
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#841617',
  },
  taskCount: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
    marginBottom: 20,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#841617',
    elevation: 2,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#222222',
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#841617',
    padding: 12,
    borderRadius: 6,
  },
  addButton: {
    backgroundColor: '#841617',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666666',
    fontSize: 16,
    marginTop: 40,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#FDF9F0',
    padding: 25,
    borderRadius: 15,
  },
  modalTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#841617',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#841617',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#222222',
    marginBottom: 10,
  },
  cancelButton: {
    alignItems: 'center',
    padding: 15,
    marginTop: 5,
  },
  cancelText: {
    color: '#841617',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
