import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  TextInput,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppStore } from '../stores/appStore';
import { analyzeProduct } from '../services/aiAnalysis';
import { RootStackParamList } from '../types/navigation';

interface HomeScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState('');
  const [showManualInput, setShowManualInput] = useState(false);
  const settings = useAppStore((state) => state.settings);
  const isAnalyzing = useAppStore((state) => state.isAnalyzing);
  const setIsAnalyzing = useAppStore((state) => state.setIsAnalyzing);
  const setCurrentResult = useAppStore((state) => state.setCurrentResult);
  const addToHistory = useAppStore((state) => state.addToHistory);
  const setError = useAppStore((state) => state.setError);

  // 从相册选择图片
  const pickImage = useCallback(async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('权限 needed', '需要访问相册权限来选择图片');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setShowManualInput(false);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      setError('选择图片失败');
    }
  }, [setError]);

  // 拍照
  const takePhoto = useCallback(async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('权限 needed', '需要相机权限来拍照');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setShowManualInput(false);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      setError('拍照失败');
    }
  }, [setError]);

  // 分析产品
  const analyze = useCallback(async () => {
    if (!selectedImage && !manualInput.trim()) {
      Alert.alert('提示', '请先选择图片或输入配料表');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const analysisOptions = {
        useMock: !settings.useCloudAnalysis,
        apiKey: settings.apiKey,
      };

      const result = await analyzeProduct(
        selectedImage || '',
        manualInput.trim() || undefined,
        analysisOptions
      );

      setCurrentResult(result);
      addToHistory(result);
      navigation.navigate('Result');
    } catch (error) {
      console.error('Analysis error:', error);
      setError('分析失败，请重试');
      Alert.alert('分析失败', '无法分析该产品，请重试');
    } finally {
      setIsAnalyzing(false);
    }
  }, [
    selectedImage,
    manualInput,
    settings.useCloudAnalysis,
    settings.apiKey,
    setIsAnalyzing,
    setError,
    setCurrentResult,
    addToHistory,
    navigation,
  ]);

  // 使用示例数据
  const useDemoData = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      const demoIngredients = `某品牌饼干
配料：小麦粉、白砂糖、植物油、全脂乳粉、食品添加剂（碳酸氢钠、碳酸氢铵、焦亚硫酸钠、食用香精、柠檬黄、日落黄）`;
      
      const result = await analyzeProduct('', demoIngredients, { useMock: true });
      setCurrentResult(result);
      addToHistory(result);
      navigation.navigate('Result');
    } catch (error) {
      console.error('Demo error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, [setIsAnalyzing, setCurrentResult, addToHistory, navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>食品配料分析</Text>
          <Text style={styles.subtitle}>拍照或输入配料表，获取健康评分</Text>
        </View>

        {/* Image Preview */}
        {selectedImage && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: selectedImage }} style={styles.image} />
            <TouchableOpacity
              style={styles.removeImageButton}
              onPress={() => setSelectedImage(null)}
            >
              <Text style={styles.removeImageText}>删除</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={takePhoto}>
            <Text style={styles.buttonIcon}>📷</Text>
            <Text style={styles.buttonText}>拍照</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.button} onPress={pickImage}>
            <Text style={styles.buttonIcon}>🖼️</Text>
            <Text style={styles.buttonText}>相册</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, showManualInput && styles.buttonActive]}
            onPress={() => setShowManualInput(!showManualInput)}
          >
            <Text style={styles.buttonIcon}>📝</Text>
            <Text style={styles.buttonText}>手动输入</Text>
          </TouchableOpacity>
        </View>

        {/* Manual Input */}
        {showManualInput && (
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.textInput}
              multiline
              numberOfLines={6}
              placeholder="请粘贴配料表内容...&#10;例如：小麦粉、白砂糖、植物油、食品添加剂（碳酸氢钠、食用香精）"
              value={manualInput}
              onChangeText={setManualInput}
              textAlignVertical="top"
            />
          </View>
        )}

        {/* Analyze Button */}
        <TouchableOpacity
          style={[
            styles.analyzeButton,
            (!selectedImage && !manualInput.trim()) && styles.analyzeButtonDisabled,
          ]}
          onPress={analyze}
          disabled={isAnalyzing || (!selectedImage && !manualInput.trim())}
        >
          {isAnalyzing ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.analyzeButtonText}>开始分析</Text>
          )}
        </TouchableOpacity>

        {/* Demo Button */}
        <TouchableOpacity style={styles.demoButton} onPress={useDemoData}>
          <Text style={styles.demoButtonText}>使用示例数据测试</Text>
        </TouchableOpacity>

        {/* History Button */}
        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => navigation.navigate('History')}
        >
          <Text style={styles.historyButtonText}>查看历史记录</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: 280,
    height: 210,
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
  },
  removeImageButton: {
    marginTop: 8,
    padding: 8,
  },
  removeImageText: {
    color: '#F44336',
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  button: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    width: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonActive: {
    backgroundColor: '#E3F2FD',
  },
  buttonIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  buttonText: {
    fontSize: 12,
    color: '#666',
  },
  inputContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textInput: {
    height: 120,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  analyzeButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  analyzeButtonDisabled: {
    backgroundColor: '#CCC',
  },
  analyzeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  demoButton: {
    backgroundColor: 'white',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  demoButtonText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  historyButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  historyButtonText: {
    color: '#666',
    fontSize: 14,
  },
});

export default HomeScreen;
