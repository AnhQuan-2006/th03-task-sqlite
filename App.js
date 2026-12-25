
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from "react-native";

import TaskRow from "./src/components/TaskRow";

import {
  initDatabase,
  loadTasks,
  insertTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "./src/db/tasksDb";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [keyword, setKeyword] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Hiển thị thông báo
  const showMessage = (message) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert("Thông báo", message);
    }
  };

  // Khởi tạo database
  useEffect(() => {
    const startApp = async () => {
      try {
        await initDatabase();
        const data = await loadTasks("");
        setTasks(data);
      } catch (err) {
        console.error("Lỗi khởi tạo SQLite:", err);
        setError("Không thể khởi tạo SQLite: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    startApp();
  }, []);

  // Tải lại danh sách
  const refreshTasks = async (searchText = keyword) => {
    try {
      const data = await loadTasks(searchText);
      setTasks(data);
      setError("");
      return true;
    } catch (err) {
      console.error("Lỗi tải danh sách:", err);
      setError(err.message);
      return false;
    }
  };

  // Thêm hoặc sửa công việc
  const handleSave = async () => {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      showMessage("Vui lòng nhập tên công việc.");
      return;
    }

    if (cleanTitle.length > 200) {
      showMessage("Tên công việc tối đa 200 ký tự.");
      return;
    }

    try {
      if (editingId !== null) {
        await updateTask(editingId, cleanTitle);
      } else {
        await insertTask(cleanTitle);
      }

      setTitle("");
      setEditingId(null);

      const success = await refreshTasks();

      if (success) {
        showMessage(
          editingId !== null
            ? "Đã cập nhật công việc."
            : "Đã thêm công việc."
        );
      }
    } catch (err) {
      console.error("Lỗi lưu công việc:", err);
      showMessage(err.message || "Không thể lưu công việc.");
    }
  };

  // Chọn công việc để sửa
  const handleEdit = (task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };

  // Hủy sửa
  const handleCancelEdit = () => {
    setTitle("");
    setEditingId(null);
  };

  // Xóa công việc
  const handleDelete = (task) => {
    const confirmDelete = async () => {
      try {
        console.log("Đang xóa công việc ID:", task.id);

        const result = await deleteTask(task.id);

        console.log("Kết quả xóa SQLite:", result);

        const success = await refreshTasks();

        if (success) {
          showMessage("Đã xóa công việc thành công.");
        }
      } catch (err) {
        console.error("Lỗi xóa công việc:", err);
        showMessage(
          "Không thể xóa công việc: " + err.message
        );
      }
    };

    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        `Bạn có chắc muốn xóa "${task.title}" không?`
      );

      if (confirmed) {
        confirmDelete();
      }
    } else {
      Alert.alert(
        "Xác nhận xóa",
        `Bạn có chắc muốn xóa "${task.title}" không?`,
        [
          {
            text: "Hủy",
            style: "cancel",
          },
          {
            text: "Xóa",
            style: "destructive",
            onPress: confirmDelete,
          },
        ]
      );
    }
  };

  // Đánh dấu hoàn thành
  const handleToggle = async (task) => {
    try {
      await toggleTask(task.id, !task.completed);
      await refreshTasks();
    } catch (err) {
      console.error("Lỗi cập nhật trạng thái:", err);
      showMessage("Không thể cập nhật trạng thái: " + err.message);
    }
  };

  // Màn hình tải dữ liệu
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>
          Đang khởi tạo dữ liệu...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        QUẢN LÝ CÔNG VIỆC
      </Text>

      <Text style={styles.subtitle}>
        Ứng dụng quản lý công việc sử dụng SQLite
      </Text>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => refreshTasks()}
          >
            <Text style={styles.buttonText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* Nhập công việc */}
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Nhập tên công việc..."
              value={title}
              onChangeText={setTitle}
              maxLength={200}
            />

            <View style={styles.formButtons}>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
              >
                <Text style={styles.buttonText}>
                  {editingId !== null
                    ? "Lưu sửa"
                    : "Thêm công việc"}
                </Text>
              </TouchableOpacity>

              {editingId !== null && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelEdit}
                >
                  <Text style={styles.buttonText}>
                    Hủy sửa
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Tìm kiếm */}
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm công việc..."
            value={keyword}
            onChangeText={(value) => {
              setKeyword(value);
              refreshTasks(value);
            }}
          />

          <Text style={styles.count}>
            Danh sách công việc: {tasks.length}
          </Text>

          {/* Danh sách công việc */}
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TaskRow
                task={item}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggle={handleToggle}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>
                Không có công việc nào.
              </Text>
            }
            contentContainerStyle={styles.list}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 20,
    paddingTop: 55,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1D4ED8",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 8,
    marginBottom: 25,
  },

  form: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },

  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },

  formButtons: {
    flexDirection: "row",
    marginTop: 12,
    gap: 8,
  },

  saveButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
  },

  cancelButton: {
    backgroundColor: "#6B7280",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  searchInput: {
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    fontSize: 16,
  },

  count: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 8,
    color: "#374151",
  },

  list: {
    paddingBottom: 30,
  },

  empty: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 35,
    fontSize: 16,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },

  loadingText: {
    marginTop: 12,
    color: "#4B5563",
  },

  errorBox: {
    backgroundColor: "#FEE2E2",
    padding: 15,
    borderRadius: 8,
  },

  errorText: {
    color: "#B91C1C",
    textAlign: "center",
    marginBottom: 12,
  },
});
