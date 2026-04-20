import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RiskLevel } from '../../types';
import { getRiskLevelColor, getRiskLevelText } from '../../utils/scoring';

interface RiskBadgeProps {
  riskLevel: RiskLevel;
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  riskLevel,
  size = 'medium',
  showText = true,
}) => {
  const color = getRiskLevelColor(riskLevel);
  const text = getRiskLevelText(riskLevel);
  
  const sizeStyles = {
    small: { paddingHorizontal: 6, paddingVertical: 2, fontSize: 10 },
    medium: { paddingHorizontal: 8, paddingVertical: 3, fontSize: 12 },
    large: { paddingHorizontal: 12, paddingVertical: 4, fontSize: 14 },
  };
  
  const dotSize = {
    small: 6,
    medium: 8,
    large: 10,
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: `${color}20`,
          paddingHorizontal: sizeStyles[size].paddingHorizontal,
          paddingVertical: sizeStyles[size].paddingVertical,
        },
      ]}
    >
      <View
        style={[
          styles.dot,
          {
            backgroundColor: color,
            width: dotSize[size],
            height: dotSize[size],
          },
        ]}
      />
      {showText && (
        <Text
          style={[
            styles.text,
            {
              color,
              fontSize: sizeStyles[size].fontSize,
            },
          ]}
        >
          {text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
  },
  dot: {
    borderRadius: 4,
    marginRight: 4,
  },
  text: {
    fontWeight: '600',
  },
});

export default RiskBadge;
