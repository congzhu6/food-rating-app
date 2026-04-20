import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScoreBreakdown } from '../../types';
import { getScoreLevel } from '../../utils/scoring';

interface ScoreCardProps {
  score: ScoreBreakdown;
  size?: 'small' | 'medium' | 'large';
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ score, size = 'medium' }) => {
  const scoreInfo = getScoreLevel(score.totalScore);
  
  const sizeStyles = {
    small: { size: 60, fontSize: 24, strokeWidth: 6 },
    medium: { size: 100, fontSize: 36, strokeWidth: 8 },
    large: { size: 140, fontSize: 48, strokeWidth: 10 },
  };
  
  const { size: circleSize, fontSize, strokeWidth } = sizeStyles[size];
  const radius = (circleSize - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progress = (score.totalScore / 100) * circumference;

  return (
    <View style={styles.container}>
      <View style={[styles.circleContainer, { width: circleSize, height: circleSize }]}>
        {/* 背景圆环 */}
        <View
          style={[
            styles.circle,
            {
              width: circleSize,
              height: circleSize,
              borderRadius: circleSize / 2,
              borderWidth: strokeWidth,
              borderColor: '#E0E0E0',
            },
          ]}
        />
        {/* 进度圆环 */}
        <View
          style={[
            styles.progressCircle,
            {
              width: circleSize,
              height: circleSize,
              borderRadius: circleSize / 2,
              borderWidth: strokeWidth,
              borderColor: scoreInfo.color,
              borderTopColor: score.totalScore < 100 ? 'transparent' : scoreInfo.color,
              borderRightColor: score.totalScore < 75 ? 'transparent' : scoreInfo.color,
              borderBottomColor: score.totalScore < 50 ? 'transparent' : scoreInfo.color,
              borderLeftColor: score.totalScore < 25 ? 'transparent' : scoreInfo.color,
            },
          ]}
        />
        {/* 分数文字 */}
        <View style={styles.scoreTextContainer}>
          <Text style={[styles.scoreText, { fontSize, color: scoreInfo.color }]}>
            {score.totalScore}
          </Text>
          <Text style={styles.maxScore}>/100</Text>
        </View>
      </View>
      <Text style={[styles.levelText, { color: scoreInfo.color }]}>
        {scoreInfo.level}
      </Text>
      <Text style={styles.descriptionText}>{scoreInfo.description}</Text>
    </View>
  );
};

// 简化的评分显示组件
export const ScoreBadge: React.FC<{ score: number; size?: 'small' | 'medium' }> = ({
  score,
  size = 'medium',
}) => {
  const scoreInfo = getScoreLevel(score);
  const badgeSize = size === 'small' ? 32 : 44;
  const fontSize = size === 'small' ? 12 : 16;

  return (
    <View
      style={[
        styles.badge,
        {
          width: badgeSize,
          height: badgeSize,
          borderRadius: badgeSize / 2,
          backgroundColor: scoreInfo.color,
        },
      ]}
    >
      <Text style={[styles.badgeText, { fontSize }]}>{score}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  circleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    position: 'absolute',
  },
  progressCircle: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }],
  },
  scoreTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontWeight: 'bold',
  },
  maxScore: {
    fontSize: 12,
    color: '#999',
  },
  levelText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  descriptionText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  badge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default ScoreCard;
