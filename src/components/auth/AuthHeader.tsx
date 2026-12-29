import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../constants/colors';

interface AuthHeaderProps {
  isRegister: boolean;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({ isRegister }) => {
  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        <Image source={require('../../../assets/images/jejakku-logo-source.png')} style={styles.brandIcon} />
        <Text style={styles.brand}>
          JEJAKKU<Text style={{ color: colors.accent }}>.</Text>
        </Text>
      </View>

      <Text style={styles.heading}>
        {isRegister ? 'Mulai cerita perjalananmu.' : 'Senang melihatmu kembali.'}
      </Text>
      <Text style={styles.subheading}>
        {isRegister
          ? 'Buat ruang pribadi untuk menyimpan tempat, rute, dan kenangan.'
          : 'Masuk dan lanjutkan jurnal perjalananmu.'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  brandIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontSize: 23,
    fontWeight: '900',
    color: colors.primary,
    letterSpacing: 1.1,
  },
  heading: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: -0.5,
  },
  subheading: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
    marginTop: 6,
  },
});
