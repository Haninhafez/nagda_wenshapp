import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_colors.dart';

/// Text style tokens.
///
/// Font stack (matches CSS design system):
///   font-family: 'Cairo', 'Tahoma', 'Arial', sans-serif
///
/// Google Fonts provides Cairo; Tahoma/Arial are native fallbacks.
/// All styles are Cairo-based for perfect Arabic rendering.
class AppTextStyles {
  AppTextStyles._();

  // ── Display / Hero ────────────────────────────────────────────────────────

  /// Splash screen app name "عطلن". 36sp / Black 900.
  static TextStyle get displayLarge => GoogleFonts.cairo(
    fontSize: 36,
    fontWeight: FontWeight.w900,
    color: AppColors.onPrimary,
    letterSpacing: 1.5,
    height: 1.3,
  );

  /// Splash subtitle. 15sp / Regular 400.
  static TextStyle get displaySmall => GoogleFonts.cairo(
    fontSize: 15,
    fontWeight: FontWeight.w400,
    color: Colors.white70,
    height: 1.5,
  );

  // ── Headings ─────────────────────────────────────────────────────────────

  /// Page titles inside bottom sheets. 24sp / ExtraBold 800.
  static TextStyle get headingLarge => GoogleFonts.cairo(
    fontSize: 24,
    fontWeight: FontWeight.w800,
    color: AppColors.textPrimary,
    height: 1.35,
  );

  /// Section headings. 20sp / Bold 700.
  static TextStyle get headingMedium => GoogleFonts.cairo(
    fontSize: 20,
    fontWeight: FontWeight.w700,
    color: AppColors.textPrimary,
    height: 1.4,
  );

  /// Sub-section headings. 17sp / SemiBold 600.
  static TextStyle get headingSmall => GoogleFonts.cairo(
    fontSize: 17,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
    height: 1.4,
  );

  // ── Body ──────────────────────────────────────────────────────────────────

  /// Primary body copy. 16sp / Medium 500.
  static TextStyle get bodyLarge => GoogleFonts.cairo(
    fontSize: 16,
    fontWeight: FontWeight.w500,
    color: AppColors.textPrimary,
    height: 1.55,
  );

  /// Secondary body / subtitles. 14sp / Regular 400.
  static TextStyle get bodyMedium => GoogleFonts.cairo(
    fontSize: 14,
    fontWeight: FontWeight.w400,
    color: AppColors.textSecondary,
    height: 1.55,
  );

  /// Captions, meta text. 12sp / Regular 400.
  static TextStyle get bodySmall => GoogleFonts.cairo(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: AppColors.textSecondary,
    height: 1.4,
  );

  // ── Labels ────────────────────────────────────────────────────────────────

  /// Input field labels, bold list item text. 14sp / SemiBold 600.
  static TextStyle get labelLarge => GoogleFonts.cairo(
    fontSize: 14,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
    height: 1.4,
  );

  /// Secondary labels, optional tags. 12sp / Medium 500.
  static TextStyle get labelSmall => GoogleFonts.cairo(
    fontSize: 12,
    fontWeight: FontWeight.w500,
    color: AppColors.textSecondary,
    height: 1.4,
  );

  // ── Interactive ───────────────────────────────────────────────────────────

  /// Primary button text. 16sp / Bold 700.
  static TextStyle get buttonPrimary => GoogleFonts.cairo(
    fontSize: 16,
    fontWeight: FontWeight.w700,
    color: AppColors.onPrimary,
    letterSpacing: 0.3,
  );

  /// Text links. 13sp / SemiBold 600 / accent color.
  static TextStyle get link => GoogleFonts.cairo(
    fontSize: 13,
    fontWeight: FontWeight.w600,
    color: AppColors.accent,
    decoration: TextDecoration.underline,
    decorationColor: AppColors.accent,
  );

  /// OTP digit inside box. 20sp / Bold 700.
  static TextStyle get otpDigit => GoogleFonts.cairo(
    fontSize: 20,
    fontWeight: FontWeight.w700,
    color: AppColors.textPrimary,
  );

  /// Countdown timer. 14sp / Bold 700 / primary color.
  static TextStyle get timer => GoogleFonts.cairo(
    fontSize: 14,
    fontWeight: FontWeight.w700,
    color: AppColors.primary,
  );

  // ── Inputs ────────────────────────────────────────────────────────────────

  /// Input field hint / placeholder. 14sp / Regular 400 / hint color.
  static TextStyle get hintStyle => GoogleFonts.cairo(
    fontSize: 14,
    fontWeight: FontWeight.w400,
    color: AppColors.hintText,
  );

  /// Error text below fields. 12sp / Regular 400 / error color.
  static TextStyle get errorStyle => GoogleFonts.cairo(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: AppColors.error,
  );

  // ─────────────────────────────────────────────────────────────────────────
  // Legacy aliases — kept so existing code compiles without changes.
  // ─────────────────────────────────────────────────────────────────────────
  static TextStyle get splashTitle => displayLarge;
  static TextStyle get splashSubtitle => displaySmall;
  static TextStyle get labelStyle => labelLarge;
  static TextStyle get buttonStyle => buttonPrimary;
}
