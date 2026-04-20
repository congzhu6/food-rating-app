import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppStore } from '../stores/appStore';
import { ScanHistoryItem } from '../types';
import { ScoreBadge } from '../components/ScoreCard/ScoreCard';
import { getScoreLevel } from '../utils/scoring';
import { RootStackParamList } from '../types/navigation';

interface HistoryScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'History'>;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const history = useAppStore((state) => state.history);
  const removeFromHistory = useAppStore((state) => state.removeFromHistory);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const setCurrentResult = useAppStore((state) => state.setCurrentResult);
  const clearHistory = useAppStore((state) => state.clearHistory);

  const favoriteHistory = history.filter((item) => item.isFavorite);
  const regularHistory = history.filter((item) => !item.isFavorite);

  const handleItemPress = (item: ScanHistoryItem) => {
    setCurrentResult(item.result);
    navigation.navigate('Result');
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      '删除记录',
      '确定要删除这条记录吗？',
      [
        { text: '取消', style: 'cancel' },
        { text: '删除', style: 'destructive', onPress: () => removeFromHistory(id) },
      ]
    );
  };

  const handleClearAll = () => {
    if (history.length === 0) return;
    Alert.alert(
      '清空历史',
      '确定要清空所有历史记录吗？此操作不可恢复。',
      [
        { text: '取消', style: 'cancel' },
        { text: '清空', style: 'destructive', onPress: clearHistory },
      ]
    );
  };

  const renderItem = ({ item }: { item: ScanHistoryItem }) => {
    const { result } = item;
    const scoreInfo = getScoreLevel(result.score.totalScore);

    return (
      <TouchableOpacity
        style={styles.historyItem}
        onPress={() => handleItemPress(item)}
        onLongPress={() => handleDelete(item.id)}
      >
        <View style={styles.itemContent}>
          <View style={styles.scoreContainer}>
            <ScoreBadge score={result.score.totalScore} size="small" />
          </View>
          
          <View style={styles.infoContainer}>
            <Text style={styles.productName} numberOfLines={1}>
              {result.productName}
            </Text>
            <Text style={styles.dateText}>
              {new Date(result.scanDate).toLocaleDateString('zh-CN')}
            </Text>
            <View style={styles.statsContainer}>
              <Text style={styles.statsText}>
                {result.additives.length > 0 
                  ? `${result.additives.length} 种添加剂`
                  : '无添加剂'}
              </Text>
              <Text style={[styles.levelText, { color: scoreInfo.color }]}>
                {scoreInfo.level}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(item.id)}
          >
            <Text style={styles.favoriteIcon}>
              {item.isFavorite ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📋</Text>
      <Text style={styles.emptyText}>暂无历史记录</Text>
      <Text style={styles.emptySubtext}>扫描食品配料表后，记录将显示在这里</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>历史记录</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearText}>清空</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Favorites Section */}
      {favoriteHistory.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>收藏</Text>
          <FlatList
            data={favoriteHistory}
            renderItem={renderItem}
            keyExtractor={(item) => `fav-${item.id}`}
            scrollEnabled={false}
          />
        </View>
      )}

      {/* All History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          全部记录 ({regularHistory.length})
        </Text>
        <FlatList
          data={regularHistory}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  clearText: {
    fontSize: 14,
    color: '#F44336',
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  historyItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  scoreContainer: {
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
  },
  productName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statsText: {
    fontSize: 12,
    color: '#666',
  },
  levelText: {
    fontSize: 12,
    fontWeight: '600',
  },
  favoriteButton: {
    padding: 8,
  },
  favoriteIcon: {
    fontSize: 24,
    color: '#FFC107',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

export default HistoryScreen;
