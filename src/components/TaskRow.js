
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const TaskRow = ({ task, onEdit, onDelete, onToggle }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.taskInfo}
        onPress={() => onToggle(task)}
      >
        <Text style={styles.checkbox}>
          {task.completed ? "☑" : "☐"}
        </Text>

        <Text
          style={[
            styles.title,
            task.completed && styles.completed,
          ]}
        >
          {task.title}
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(task)}
        >
          <Text style={styles.buttonText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(task)}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginVertical: 6,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },
  taskInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    fontSize: 23,
    marginRight: 10,
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  actions: {
    flexDirection: "row",
    gap: 7,
  },
  editButton: {
    backgroundColor: "#2563EB",
    padding: 9,
    borderRadius: 6,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    padding: 9,
    borderRadius: 6,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});

export default TaskRow;
