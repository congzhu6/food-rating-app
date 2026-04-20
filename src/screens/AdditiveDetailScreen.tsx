import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RiskBadge } from '../components/RiskBadge/RiskBadge';
import { getRiskLevelColor, getRiskLevelText } from '../utils/scoring';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'AdditiveDetail'>;

export const AdditiveDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { additive } = route.params;

  const riskColor = getRiskLevelColor(additive.riskLevel);
  const riskText = getRiskLevelText(additive.riskLevel);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: `${riskColor}15` }]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.additiveName}>{additive.name}</Text>
            {additive.eNumber && (
              <Text style={styles.eNumber}>{additive.eNumber}</Text>
            )}
            <View style={styles.riskContainer}>
              <RiskBadge riskLevel={additive.riskLevel} size="large" />
            </View>
          </View>
        </View>

        {/* Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>功能类别</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{additive.category}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>简介</Text>
          <Text style={styles.description}>{additive.description}</Text>
        </View>

        {/* Health Effects */}
        {additive.healthEffects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>潜在健康影响</Text>
            {additive.healthEffects.map((effect, index) => (
              <View key={index} style={styles.effectItem}>
                <Text style={styles.effectBullet}>•</Text>
                <Text style={styles.effectText}>{effect}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Usage Limits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>使用限制</Text>
          <Text style={styles.usageLimits}>{additive.usageLimits}</Text>
        </View>

        {/* Alternative Names */}
        {additive.names.length > 1 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>其他名称</Text>
            <View style={styles.namesContainer}>
              {additive.names
                .filter(name => name !== additive.name)
                .map((name, index) => (
                  <View key={index} style={styles.nameBadge}>
                    <Text style={styles.nameText}>{name}</Text>
                  </View>
                ))}
            </View>
          </View>
        )}

        {/* Sources */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>参考来源</Text>
          {additive.sources.map((source, index) => (
            <Text key={index} style={styles.sourceText}>• {source}</Text>
          ))}
        </View>

        {/* Bottom Padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 16,
  },
  backIcon: {
    fontSize: 28,
    color: '#333',
  },
  headerContent: {
    alignItems: 'center',
  },
  additiveName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  eNumber: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  riskContainer: {
    marginTop: 16,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: '#E3F2FD',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  categoryText: {
    color: '#1976D2',
    fontSize: 14,
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
  },
  effectItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  effectBullet: {
    fontSize: 14,
    color: '#F44336',
    marginRight: 8,
    lineHeight: 20,
  },
  effectText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  usageLimits: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  namesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  nameBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  nameText: {
    fontSize: 13,
    color: '#666',
  },
  sourceText: {
    fontSize: 13,
    color: '#888',
    marginBottom: 4,
  },
  bottomPadding: {
    height: 30,
  },
});

export default AdditiveDetailScreen;
