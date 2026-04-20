import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ingredient, Additive } from '../../types';
import { RiskBadge } from '../RiskBadge/RiskBadge';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';

interface IngredientListProps {
  ingredients: Ingredient[];
  additives: Additive[];
  showAll?: boolean;
}

export const IngredientList: React.FC<IngredientListProps> = ({
  ingredients,
  additives,
  showAll = false,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const displayIngredients = showAll ? ingredients : ingredients.slice(0, 8);
  const hasMore = ingredients.length > 8 && !showAll;

  const handleAdditivePress = (additive: Additive) => {
    navigation.navigate('AdditiveDetail', { additive });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>配料成分</Text>
      <View style={styles.list}>
        {displayIngredients.map((ingredient, index) => (
          <IngredientItem
            key={index}
            ingredient={ingredient}
            onPress={ingredient.additiveInfo ? () => handleAdditivePress(ingredient.additiveInfo!) : undefined}
          />
        ))}
        {hasMore && (
          <Text style={styles.moreText}>
            还有 {ingredients.length - 8} 种成分...
          </Text>
        )}
      </View>
      
      {additives.length > 0 && (
        <View style={styles.additivesSection}>
          <Text style={styles.subtitle}>检测到的添加剂</Text>
          {additives.map((additive) => (
            <TouchableOpacity
              key={additive.id}
              style={styles.additiveItem}
              onPress={() => handleAdditivePress(additive)}
            >
              <View style={styles.additiveInfo}>
                <Text style={styles.additiveName}>{additive.name}</Text>
                {additive.eNumber && (
                  <Text style={styles.eNumber}>{additive.eNumber}</Text>
                )}
              </View>
              <RiskBadge riskLevel={additive.riskLevel} size="small" />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const IngredientItem: React.FC<{
  ingredient: Ingredient;
  onPress?: () => void;
}> = ({ ingredient, onPress }) => {
  const Wrapper = onPress ? TouchableOpacity : View;
  
  return (
    <Wrapper
      style={[
        styles.ingredientItem,
        ingredient.isAdditive && styles.additiveIngredient,
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <Text
        style={[
          styles.ingredientName,
          ingredient.isAdditive && styles.additiveText,
        ]}
      >
        {ingredient.name}
      </Text>
      {ingredient.isAdditive && ingredient.additiveInfo && (
        <RiskBadge riskLevel={ingredient.additiveInfo.riskLevel} size="small" showText={false} />
      )}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#555',
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  additiveIngredient: {
    backgroundColor: '#FFF3E0',
  },
  ingredientName: {
    fontSize: 13,
    color: '#666',
  },
  additiveText: {
    color: '#E65100',
    fontWeight: '500',
  },
  moreText: {
    fontSize: 12,
    color: '#999',
    paddingVertical: 6,
  },
  additivesSection: {
    marginTop: 20,
  },
  additiveItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAFAFA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  additiveInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  additiveName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  eNumber: {
    fontSize: 12,
    color: '#999',
    backgroundColor: '#EEE',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
});

export default IngredientList;
