import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native'
import { colors, spacing, typography } from '../theme'

type ButtonVariant = 'primary' | 'secondary' | 'outline'

interface ButtonProps {
  title: string
  onPress: () => void
  variant?: ButtonVariant
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = false,
}: ButtonProps) => {
  const getBackgroundColor = () => {
    if (disabled) {
      return colors.gray[300]
    }

    if (variant === 'primary') {
      return colors.primary.main
    }
    if (variant === 'secondary') {
      return colors.secondary.main
    }
    return colors.transparent
  }

  const getTextColor = () => {
    if (disabled) {
      return colors.text.disabled
    }

    if (variant === 'outline') {
      return colors.primary.main
    }
    return colors.white
  }

  const getBorderStyle = () => {
    if (variant === 'outline') {
      return {
        borderWidth: 2,
        borderColor: disabled ? colors.gray[300] : colors.primary.main,
      }
    }
    return {}
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        getBorderStyle(),
        fullWidth && styles.fullWidth,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  text: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  fullWidth: {
    width: '100%',
  },
})
