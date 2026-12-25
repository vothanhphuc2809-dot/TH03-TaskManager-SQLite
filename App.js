
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import * as SQLite from 'expo-sqlite';

export default function App() {
  const [db, setDb] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [keyword, setKeyword] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // 1. KHỞI TẠO DATABASE SQLITE
  useEffect(() => {
    initDatabase();
  }, []);

  const initDatabase = async () => {
    try {
      const database = await SQLite.openDatabaseAsync(
        'TaskManager.db'
      );

      await database.execAsync(`
        CREATE TABLE IF NOT EXISTS tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT,
          completed INTEGER DEFAULT 0,
          createdAt INTEGER
        );
      `);

      setDb(database);

      await loadTasks(database);

    } catch (error) {
      console.log('SQLite Error:', error);
      setMessage('Không thể kết nối SQLite!');
    } finally {
      setLoading(false);
    }
  };

  // 2. LẤY DANH SÁCH CÔNG VIỆC
  const loadTasks = async (database = db) => {
    if (!database) return;

    try {
      const data = await database.getAllAsync(
        'SELECT * FROM tasks ORDER BY id DESC'
      );

      setTasks(data);

    } catch (error) {
      console.log(error);
      setMessage('Không thể tải danh sách công việc!');
    }
  };

  // 3. XÓA FORM
  const clearForm = () => {
    setTitle('');
    setDescription('');
    setEditingId(null);
  };

  // 4. THÊM VÀ CẬP NHẬT CÔNG VIỆC
  const saveTask = async () => {
    if (!title.trim()) {
      setMessage('Vui lòng nhập tên công việc!');
      return;
    }

    if (!db) {
      setMessage('Cơ sở dữ liệu chưa sẵn sàng!');
      return;
    }

    try {
      // KIỂM TRA CÔNG VIỆC TRÙNG TÊN
      let duplicate;

      if (editingId !== null) {
        duplicate = await db.getFirstAsync(
          `SELECT id FROM tasks
           WHERE LOWER(title) = LOWER(?)
           AND id != ?`,
          title.trim(),
          editingId
        );
      } else {
        duplicate = await db.getFirstAsync(
          `SELECT id FROM tasks
           WHERE LOWER(title) = LOWER(?)`,
          title.trim()
        );
      }

      if (duplicate) {
        setMessage('Công việc này đã tồn tại!');
        return;
      }

      if (editingId !== null) {
        // CẬP NHẬT CÔNG VIỆC
        await db.runAsync(
          `UPDATE tasks
           SET title = ?, description = ?
           WHERE id = ?`,
          title.trim(),
          description.trim(),
          editingId
        );

        setMessage('Cập nhật công việc thành công!');

      } else {
        // THÊM CÔNG VIỆC MỚI
        await db.runAsync(
          `INSERT INTO tasks
           (title, description, completed, createdAt)
           VALUES (?, ?, 0, ?)`,
          title.trim(),
          description.trim(),
          Date.now()
        );

        setMessage('Thêm công việc thành công!');
      }

      clearForm();
      await loadTasks();

    } catch (error) {
      console.log(error);
      setMessage('Có lỗi xảy ra khi lưu công việc!');
    }
  };

  // 5. CHỌN CÔNG VIỆC ĐỂ SỬA
  const editTask = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || '');
    setMessage('');
  };

  // 6. XÓA CÔNG VIỆC
  const deleteTask = (id) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa công việc này?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await db.runAsync(
                'DELETE FROM tasks WHERE id = ?',
                id
              );

              if (editingId === id) {
                clearForm();
              }

              await loadTasks();

              setMessage('Xóa công việc thành công!');

            } catch (error) {
              setMessage('Không thể xóa công việc!');
            }
          }
        }
      ]
    );
  };

  // 7. ĐÁNH DẤU HOÀN THÀNH
  const toggleTask = async (task) => {
    try {
      await db.runAsync(
        'UPDATE tasks SET completed = ? WHERE id = ?',
        task.completed === 1 ? 0 : 1,
        task.id
      );

      await loadTasks();

    } catch (error) {
      setMessage('Không thể cập nhật trạng thái!');
    }
  };

  // 8. TÌM KIẾM CÔNG VIỆC
  const filteredTasks = tasks.filter(item => {
    const search = keyword.trim().toLowerCase();

    return (
      item.title.toLowerCase().includes(search) ||
      (item.description || '').toLowerCase().includes(search)
    );
  });

  // 9. GIAO DIỆN TỪNG CÔNG VIỆC
  const renderTask = ({ item }) => (
    <View style={styles.taskCard}>

      <TouchableOpacity
        style={styles.taskInfo}
        onPress={() => toggleTask(item)}
      >
        <Text style={[
          styles.taskTitle,
          item.completed === 1 && styles.completed
        ]}>
          {item.completed === 1 ? '✓ ' : '○ '}
          {item.title}
        </Text>

        <Text style={styles.taskDescription}>
          {item.description || 'Không có mô tả'}
        </Text>

        <Text style={styles.status}>
          {item.completed === 1
            ? 'Đã hoàn thành'
            : 'Chưa hoàn thành'}
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => editTask(item)}
        >
          <Text style={styles.buttonText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteTask(item.id)}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>

    </View>
  );

  // 10. MÀN HÌNH LOADING
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#5B43C6"
        />

        <Text style={styles.loadingText}>
          Đang khởi tạo SQLite...
        </Text>
      </View>
    );
  }

  // 11. GIAO DIỆN CHÍNH
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios' ? 'padding' : undefined
      }
    >
      <StatusBar
        backgroundColor="#5B43C6"
        barStyle="light-content"
      />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          📝 TASK MANAGER
        </Text>

        <Text style={styles.subtitle}>
          Quản lý công việc với SQLite
        </Text>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={renderTask}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}

        ListHeaderComponent={
          <>

            {/* FORM THÊM / SỬA */}
            <View style={styles.form}>
              <Text style={styles.formTitle}>
                {editingId !== null
                  ? '✏️ CẬP NHẬT CÔNG VIỆC'
                  : '➕ THÊM CÔNG VIỆC'}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Nhập tên công việc *"
                value={title}
                onChangeText={setTitle}
              />

              <TextInput
                style={[
                  styles.input,
                  styles.descriptionInput
                ]}
                placeholder="Nhập mô tả công việc"
                value={description}
                onChangeText={setDescription}
                multiline
              />

              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveTask}
              >
                <Text style={styles.buttonText}>
                  {editingId !== null
                    ? 'CẬP NHẬT'
                    : 'THÊM CÔNG VIỆC'}
                </Text>
              </TouchableOpacity>

              {editingId !== null && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={clearForm}
                >
                  <Text style={styles.cancelText}>
                    Hủy chỉnh sửa
                  </Text>
                </TouchableOpacity>
              )}

              {message !== '' && (
                <Text style={styles.message}>
                  {message}
                </Text>
              )}
            </View>

            {/* TÌM KIẾM */}
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                placeholder="🔍 Tìm kiếm công việc..."
                value={keyword}
                onChangeText={setKeyword}
              />
            </View>

            {/* THỐNG KÊ */}
            <View style={styles.statistics}>
              <Text style={styles.statText}>
                Tổng: {tasks.length}
              </Text>

              <Text style={styles.statText}>
                Hoàn thành: {
                  tasks.filter(
                    item => item.completed === 1
                  ).length
                }
              </Text>
            </View>

            <Text style={styles.listTitle}>
              DANH SÁCH CÔNG VIỆC
            </Text>

          </>
        }

        ListEmptyComponent={
          <Text style={styles.empty}>
            {keyword
              ? 'Không tìm thấy công việc!'
              : 'Chưa có công việc nào. Hãy thêm công việc mới!'}
          </Text>
        }

        ListFooterComponent={
          <Text style={styles.footer}>
            💾 Dữ liệu được lưu cục bộ bằng SQLite
          </Text>
        }
      />

    </KeyboardAvoidingView>
  );
}

// 12. STYLE GIAO DIỆN
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F3FF'
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F3FF'
  },

  loadingText: {
    marginTop: 12,
    color: '#5B43C6'
  },

  header: {
    backgroundColor: '#5B43C6',
    paddingTop: 45,
    paddingBottom: 25,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#E5DFFF',
    marginTop: 7,
    fontSize: 14
  },

  listContent: {
    padding: 15,
    paddingBottom: 30
  },

  form: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2
  },

  formTitle: {
    color: '#5B43C6',
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 14
  },

  input: {
    backgroundColor: '#F8F7FC',
    borderWidth: 1,
    borderColor: '#DDD5FF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    fontSize: 15
  },

  descriptionInput: {
    height: 75,
    textAlignVertical: 'top'
  },

  saveButton: {
    backgroundColor: '#5B43C6',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13
  },

  cancelButton: {
    alignItems: 'center',
    padding: 10
  },

  cancelText: {
    color: '#777777'
  },

  message: {
    color: '#D35400',
    textAlign: 'center',
    marginTop: 12,
    fontWeight: 'bold'
  },

  searchBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDD5FF'
  },

  searchInput: {
    padding: 13,
    fontSize: 15
  },

  statistics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#E5F8EC',
    padding: 13,
    borderRadius: 10,
    marginBottom: 18
  },

  statText: {
    color: '#168044',
    fontWeight: 'bold'
  },

  listTitle: {
    color: '#5B43C6',
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 12
  },

  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#5B43C6',
    elevation: 2
  },

  taskInfo: {
    marginBottom: 12
  },

  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#292344'
  },

  completed: {
    color: '#168044',
    textDecorationLine: 'line-through'
  },

  taskDescription: {
    color: '#777777',
    marginTop: 7,
    fontSize: 14
  },

  status: {
    color: '#5B43C6',
    fontSize: 12,
    marginTop: 7
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  },

  editButton: {
    backgroundColor: '#E89B24',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8,
    marginRight: 10
  },

  deleteButton: {
    backgroundColor: '#DC3545',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8
  },

  empty: {
    color: '#888888',
    textAlign: 'center',
    marginTop: 25,
    lineHeight: 22
  },

  footer: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 15,
    fontSize: 12
  }

});
