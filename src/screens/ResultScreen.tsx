import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppStore } from '../stores/appStore';
import { ScoreCard } from '../components/ScoreCard/ScoreCard';
import { RiskBadge } from '../components/RiskBadge/RiskBadge';
import { IngredientList } from '../components/IngredientList/IngredientList';
import { RiskFactor, PositiveFactor } from '../types';
import { getRiskLevelColor } from '../utils/scoring';
import { RootStackParamList } from '../types/navigation';

interface ResultScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Result'>;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ navigation }) => {
  const currentResult = useAppStore((state) => state.currentResult);

  if (!currentResult) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>暂无分析结果</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.backButtonText}>返回首页</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const { score, riskFactors, positiveFactors, ingredients, additives, productName, imageUri } = currentResult;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header with Score */}
        <View style={styles.header}>
          {imageUri && (
            <Image source={{ uri: imageUri }} style={styles.productImage} />
          )}
          <Text style={styles.productName}>{productName}</Text>
          <ScoreCard score={score} size="large" />
        </View>

        {/* Risk Factors Section */}
        {riskFactors.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>⚠️</Text>
              <Text style={styles.sectionTitle}>需要注意</Text>
              <Text style={styles.sectionCount}>{riskFactors.length} 项</Text>
            </View>
            {riskFactors.map((factor, index) => (
              <RiskFactorItem key={index} factor={factor} />
            ))}
          </View>
        )}

        {/* Positive Factors Section */}
        {positiveFactors.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>✅</Text>
              <Text style={styles.sectionTitle}>优点</Text>
              <Text style={styles.sectionCount}>{positiveFactors.length} 项</Text>
            </View>
            {positiveFactors.map((factor, index) => (
              <PositiveFactorItem key={index} factor={factor} />
            ))}
          </View>
        )}

        {/* Additives Summary */}
        {additives.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🧪</Text>
              <Text style={styles.sectionTitle}>添加剂分析</Text>
            </View>
            <View style={styles.additivesSummary}>
              <AdditiveCountBadge
                count={additives.filter(a => a.riskLevel === 'high').length}
                label="高风险"
                color="#F44336"
              />
              <AdditiveCountBadge
                count={additives.filter(a => a.riskLevel === 'medium').length}
                label="中风险"
                color="#FF9800"
              />
              <AdditiveCountBadge
                count={additives.filter(a => a.riskLevel === 'low' || a.riskLevel === 'safe').length}
                label="低风险"
                color="#4CAF50"
              />
            </View>
            <TouchableOpacity
              style={styles.viewAdditivesButton}
              onPress={() => navigation.navigate('AdditiveDetail', { additive: additives[0] })}
            >
              <Text style={styles.viewAdditivesText}>查看添加剂详情</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Ingredients List */}
        <IngredientList
          ingredients={ingredients}
          additives={additives}
        />

        {/* Bottom Padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.actionButtonText}>再拍一张</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const RiskFactorItem: React.FC<{ factor: RiskFactor }> = ({ factor }) => {
  return (
    <View style={styles.factorItem}>
      <View style={styles.factorHeader}>
        <Text style={styles.factorName}>{factor.name}</Text>
        {factor.riskLevel && (
          <RiskBadge riskLevel={factor.riskLevel} size="small" />
        )}
      </View>
      <Text style={styles.factorDescription}>{factor.description}</Text>
      {factor.value !== undefined && (
        <Text style={styles.factorValue}>
          {typeof factor.value === 'number' ? `${factor.value}${getUnit(factor.type)}` : factor.value}
        </Text>
      )}
    </View>
  );
};

const PositiveFactorItem: React.FC<{ factor: PositiveFactor }> = ({ factor }) => {
  return (
    <View style={[styles.factorItem, styles.positiveFactorItem]}>
      <View style={styles.factorHeader}>
        <Text style={[styles.factorName, styles.positiveFactorName]}>{factor.name}</Text>
        <Text style={styles.positiveIcon}>✓</Text>
      </View>
      <Text style={styles.factorDescription}>{factor.description}</Text>
      {factor.value !== undefined && (
        <Text style={styles.factorValue}>
          {typeof factor.value === 'number' ? `${factor.value}${getUnit(factor.type)}` : factor.value}
        </Text>
      )}
    </View>
  );
};

const AdditiveCountBadge: React.FC<{ count: number; label: string; color: string }> = ({
  count,
  label,
  color,
}) => (
  <View style={[styles.countBadge, { backgroundColor: `${color}15` }]}>
    <Text style={[styles.countNumber, { color }]}>{count}</Text>
    <Text style={[styles.countLabel, { color }]}>{label}</Text>
  </View>
);

const getUnit = (type: string): string => {
  switch (type) {
    case 'sugar':
      return 'g/100g';
    case 'sodium':
      return 'mg/100g';
    case 'fat':
      return 'g';
    default:
      return '';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  header: {
    backgroundColor: 'white',
    alignItems: 'center',
    padding: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#F0F0F0',
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  sectionCount: {
    fontSize: 14,
    color: '#999',
  },
  factorItem: {
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  positiveFactorItem: {
    backgroundColor: '#F0FFF4',
  },
  factorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  factorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  positiveFactorName: {
    color: '#2E7D32',
  },
  positiveIcon: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  factorDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  factorValue: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  additivesSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  countBadge: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    minWidth: 70,
  },
  countNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  countLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  viewAdditivesButton: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  viewAdditivesText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 80,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  actionButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ResultScreen;
