import 'package:flutter/material.dart';

/// Design token mapping from the CSS/Tailwind design system.
///
/// CSS variable → Flutter constant mapping:
///
/// | CSS Variable             | Flutter Constant            | Value       |
/// |--------------------------|----------------------------|-------------|
/// | --color-primary          | AppColors.primary           | #1E2D6B     |
/// | --color-accent           | AppColors.accent            | #FF5722     |
/// | --color-accent-light     | AppColors.accentLight       | #FFF0EB     |
/// | --color-background       | AppColors.background        | #F7F8FC     |
/// | --color-surface          | AppColors.surface           | #FFFFFF     |
/// | --color-text-primary     | AppColors.textPrimary       | #1A1A2E     |
/// | --color-text-secondary   | AppColors.textSecondary     | #757575     |
/// | --color-border           | AppColors.border            | #E0E0E0     |
/// | --color-divider          | AppColors.divider           | #EEEEEE     |
/// | --color-on-primary       | AppColors.onPrimary         | #FFFFFF     |
/// | --color-on-accent        | AppColors.onAccent          | #FFFFFF     |
/// | --color-success          | AppColors.success           | #43A047     |
/// | --color-success-light    | AppColors.successLight      | #E8F5E9     |
/// | --color-warning          | AppColors.warning           | #F9A825     |
/// | --color-warning-light    | AppColors.warningLight      | #FFF8E1     |
/// | --color-error            | AppColors.error             | #E53935     |
/// | --color-error-light      | AppColors.errorLight        | #FFEBEE     |
class AppColors {
  AppColors._();

  // ── Primary brand ────────────────────────────────────────────────────────
  /// Deep navy blue — main brand color. CSS: --color-primary
  static const Color primary = Color(0xFF1E2D6B);

  /// Medium blue — used for the top app-bar / header gradient end.
  static const Color primaryVariant = Color(0xFF1A3A8F);

  /// Content rendered on top of [primary] (icons, text). CSS: --color-on-primary
  static const Color onPrimary = Color(0xFFFFFFFF);

  // ── Accent ───────────────────────────────────────────────────────────────
  /// Orange accent — buttons, active states, logo bg. CSS: --color-accent
  static const Color accent = Color(0xFFFF5722);

  /// Light tinted orange — chips, badges, tag backgrounds. CSS: --color-accent-light
  static const Color accentLight = Color(0xFFFFF0EB);

  /// Content rendered on top of [accent]. CSS: --color-on-accent
  static const Color onAccent = Color(0xFFFFFFFF);

  // ── Background & surface ──────────────────────────────────────────────────
  /// Page scaffold background. CSS: --color-background
  static const Color background = Color(0xFFF7F8FC);

  /// Card / bottom-sheet / dialog surface. CSS: --color-surface
  static const Color surface = Color(0xFFFFFFFF);

  // ── Text ─────────────────────────────────────────────────────────────────
  /// Body copy, headings. CSS: --color-text-primary
  static const Color textPrimary = Color(0xFF1A1A2E);

  /// Captions, placeholders, meta text. CSS: --color-text-secondary
  static const Color textSecondary = Color(0xFF757575);

  /// Input placeholder / hint text.
  static const Color hintText = Color(0xFF9E9E9E);

  // ── Borders & dividers ────────────────────────────────────────────────────
  /// Input fields, card outlines. CSS: --color-border
  static const Color border = Color(0xFFE0E0E0);

  /// Horizontal rules inside cards. CSS: --color-divider
  static const Color divider = Color(0xFFEEEEEE);

  // ── Semantic ──────────────────────────────────────────────────────────────
  /// Success green. CSS: --color-success
  static const Color success = Color(0xFF43A047);

  /// Light success tint (backgrounds). CSS: --color-success-light
  static const Color successLight = Color(0xFFE8F5E9);

  /// Warning amber. CSS: --color-warning
  static const Color warning = Color(0xFFF9A825);

  /// Light warning tint. CSS: --color-warning-light
  static const Color warningLight = Color(0xFFFFF8E1);

  /// Error red. CSS: --color-error
  static const Color error = Color(0xFFE53935);

  /// Light error tint. CSS: --color-error-light
  static const Color errorLight = Color(0xFFFFEBEE);

  // ── Misc helpers ─────────────────────────────────────────────────────────
  static const Color white = Color(0xFFFFFFFF);
  static const Color black = Color(0xFF000000);
  static const Color transparent = Color(0x00000000);

  /// Overlay scrim on bottom sheets / modals.
  static const Color scrim = Color(0x661A1A2E);

  // ─────────────────────────────────────────────────────────────────────────
  // Legacy aliases — kept so existing code compiles without changes.
  // Prefer the semantic names above in new code.
  // ─────────────────────────────────────────────────────────────────────────
  static const Color primaryBlue = primary;
  static const Color mediumBlue = primaryVariant;
  static const Color orange = accent;
  static const Color lightGrey = Color(0xFFF5F5F5);
  static const Color borderColor = border;
  static const Color hintColor = hintText;
  static const Color darkText = textPrimary;
  static const Color greyText = textSecondary;
  static const Color errorColor = error;
  static const Color successColor = success;
}
