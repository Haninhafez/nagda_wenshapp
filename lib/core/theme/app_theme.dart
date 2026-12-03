import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_colors.dart';

/// Maps the Tailwind/CSS design-system tokens to Flutter's ThemeData.
///
/// Usage:
/// ```dart
/// MaterialApp(
///   theme: AppTheme.lightTheme,
///   darkTheme: AppTheme.darkTheme,
///   themeMode: ThemeMode.light,
/// )
/// ```
class AppTheme {
  AppTheme._();

  // ─────────────────────────────────────────────────────────────────────────
  // Light Theme  (primary design, matches the images)
  // ─────────────────────────────────────────────────────────────────────────
  static ThemeData get lightTheme => _build(Brightness.light);

  // ─────────────────────────────────────────────────────────────────────────
  // Dark Theme  (future extension — tokens preserved for when needed)
  // ─────────────────────────────────────────────────────────────────────────
  static ThemeData get darkTheme => _build(Brightness.dark);

  // ─────────────────────────────────────────────────────────────────────────
  // Internal builder
  // ─────────────────────────────────────────────────────────────────────────
  static ThemeData _build(Brightness brightness) {
    final isDark = brightness == Brightness.dark;

    // ── Color scheme ──────────────────────────────────────────────────────
    // Maps CSS --color-* tokens to Material 3 ColorScheme roles.
    //
    // CSS → ColorScheme
    // --color-primary          → primary
    // --color-on-primary       → onPrimary
    // --color-accent           → secondary  (used as the accent role in M3)
    // --color-on-accent        → onSecondary
    // --color-accent-light     → secondaryContainer
    // --color-surface          → surface
    // --color-background       → surfaceContainerHighest (used as page bg)
    // --color-error            → error
    // --color-error-light      → errorContainer
    // --color-text-primary     → onSurface
    // --color-text-secondary   → onSurfaceVariant
    // --color-border           → outline
    // --color-divider          → outlineVariant
    final colorScheme = isDark
        ? ColorScheme(
            brightness: Brightness.dark,
            // Primary
            primary: AppColors.primaryVariant,
            onPrimary: AppColors.onPrimary,
            primaryContainer: AppColors.primary,
            onPrimaryContainer: AppColors.onPrimary,
            // Secondary (accent)
            secondary: AppColors.accent,
            onSecondary: AppColors.onAccent,
            secondaryContainer: AppColors.accentLight,
            onSecondaryContainer: AppColors.textPrimary,
            // Tertiary — not used, kept neutral
            tertiary: AppColors.warning,
            onTertiary: AppColors.onPrimary,
            tertiaryContainer: AppColors.warningLight,
            onTertiaryContainer: AppColors.textPrimary,
            // Error
            error: AppColors.error,
            onError: AppColors.onPrimary,
            errorContainer: AppColors.errorLight,
            onErrorContainer: AppColors.error,
            // Surface / background (dark variants)
            surface: const Color(0xFF1C2333),
            onSurface: const Color(0xFFECEFF1),
            surfaceContainerHighest: const Color(0xFF161C2C),
            onSurfaceVariant: const Color(0xFF9E9E9E),
            // Outline
            outline: const Color(0xFF3A3F55),
            outlineVariant: const Color(0xFF2A2F45),
            // Other
            shadow: AppColors.black,
            scrim: AppColors.scrim,
            inverseSurface: AppColors.textPrimary,
            onInverseSurface: AppColors.surface,
            inversePrimary: AppColors.primaryVariant,
          )
        : ColorScheme(
            brightness: Brightness.light,
            // Primary — CSS: --color-primary
            primary: AppColors.primary,
            onPrimary: AppColors.onPrimary,
            primaryContainer: AppColors.primaryVariant,
            onPrimaryContainer: AppColors.onPrimary,
            // Secondary (accent) — CSS: --color-accent
            secondary: AppColors.accent,
            onSecondary: AppColors.onAccent,
            secondaryContainer: AppColors.accentLight,
            onSecondaryContainer: AppColors.textPrimary,
            // Tertiary
            tertiary: AppColors.warning,
            onTertiary: AppColors.onPrimary,
            tertiaryContainer: AppColors.warningLight,
            onTertiaryContainer: AppColors.textPrimary,
            // Error — CSS: --color-error
            error: AppColors.error,
            onError: AppColors.onPrimary,
            errorContainer: AppColors.errorLight,
            onErrorContainer: AppColors.error,
            // Surface — CSS: --color-surface
            surface: AppColors.surface,
            onSurface: AppColors.textPrimary,
            // Background — CSS: --color-background
            surfaceContainerHighest: AppColors.background,
            onSurfaceVariant: AppColors.textSecondary,
            // Outline — CSS: --color-border / --color-divider
            outline: AppColors.border,
            outlineVariant: AppColors.divider,
            // Other
            shadow: AppColors.black,
            scrim: AppColors.scrim,
            inverseSurface: AppColors.textPrimary,
            onInverseSurface: AppColors.surface,
            inversePrimary: AppColors.primaryVariant,
          );

    // ── System UI overlay ─────────────────────────────────────────────────
    final systemOverlay = isDark
        ? SystemUiOverlayStyle.light
        : SystemUiOverlayStyle.dark.copyWith(
            statusBarColor: Colors.transparent,
          );

    // ── Base text theme (Cairo for all Arabic text) ───────────────────────
    final cairoTextTheme =
        GoogleFonts.cairoTextTheme(
          isDark ? ThemeData.dark().textTheme : ThemeData.light().textTheme,
        ).apply(
          bodyColor: colorScheme.onSurface,
          displayColor: colorScheme.onSurface,
        );

    return ThemeData(
      useMaterial3: true,
      brightness: brightness,
      colorScheme: colorScheme,

      // CSS: font-family: 'Cairo', 'Tahoma', 'Arial', sans-serif
      fontFamily: GoogleFonts.cairo().fontFamily,
      textTheme: cairoTextTheme,

      // Scaffold uses --color-primary (blue) because the app uses a full-bleed
      // blue background on auth screens. Individual screens override if needed.
      scaffoldBackgroundColor: AppColors.primary,

      // ── AppBar ──────────────────────────────────────────────────────────
      appBarTheme: AppBarTheme(
        backgroundColor: AppColors.primary,
        foregroundColor: AppColors.onPrimary,
        elevation: 0,
        scrolledUnderElevation: 0,
        systemOverlayStyle: systemOverlay,
        centerTitle: false,
        titleTextStyle: GoogleFonts.cairo(
          fontSize: 18,
          fontWeight: FontWeight.w700,
          color: AppColors.onPrimary,
        ),
        iconTheme: const IconThemeData(color: AppColors.onPrimary),
        actionsIconTheme: const IconThemeData(color: AppColors.onPrimary),
      ),

      // ── ElevatedButton → primary action (--color-primary bg) ────────────
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: colorScheme.primary,
          foregroundColor: colorScheme.onPrimary,
          disabledBackgroundColor: AppColors.border,
          disabledForegroundColor: AppColors.hintText,
          minimumSize: const Size(double.infinity, 52),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
          textStyle: GoogleFonts.cairo(
            fontSize: 16,
            fontWeight: FontWeight.w700,
          ),
          elevation: 0,
        ),
      ),

      // ── OutlinedButton → secondary action ───────────────────────────────
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: colorScheme.primary,
          minimumSize: const Size(double.infinity, 52),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
          side: BorderSide(color: colorScheme.primary, width: 1.5),
          textStyle: GoogleFonts.cairo(
            fontSize: 16,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),

      // ── TextButton → links, skip actions ────────────────────────────────
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: colorScheme.secondary,
          textStyle: GoogleFonts.cairo(
            fontSize: 14,
            fontWeight: FontWeight.w600,
          ),
          minimumSize: const Size(0, 44),
        ),
      ),

      // ── InputDecoration (text fields) ────────────────────────────────────
      // Matches the white bottom-sheet form style from the images.
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: isDark ? const Color(0xFF252B3B) : AppColors.background,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 14,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide.none,
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(
            color: isDark ? const Color(0xFF3A3F55) : AppColors.border,
            width: 1,
          ),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(
            color: colorScheme.secondary, // --color-accent (orange)
            width: 1.5,
          ),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(color: colorScheme.error, width: 1.5),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide(color: colorScheme.error, width: 1.5),
        ),
        hintStyle: GoogleFonts.cairo(
          fontSize: 14,
          fontWeight: FontWeight.w400,
          color: AppColors.hintText,
        ),
        labelStyle: GoogleFonts.cairo(
          fontSize: 14,
          fontWeight: FontWeight.w600,
          color: isDark ? AppColors.onPrimary : AppColors.textPrimary,
        ),
        floatingLabelStyle: GoogleFonts.cairo(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: colorScheme.secondary,
        ),
        errorStyle: GoogleFonts.cairo(fontSize: 12, color: colorScheme.error),
        prefixIconColor: AppColors.hintText,
        suffixIconColor: AppColors.hintText,
      ),

      // ── Card ─────────────────────────────────────────────────────────────
      cardTheme: CardThemeData(
        color: colorScheme.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(color: colorScheme.outlineVariant, width: 1),
        ),
        margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      ),

      // ── Checkbox (terms & conditions) ────────────────────────────────────
      checkboxTheme: CheckboxThemeData(
        fillColor: WidgetStateProperty.resolveWith((states) {
          if (states.contains(WidgetState.selected)) {
            return colorScheme.secondary; // orange when checked
          }
          return Colors.transparent;
        }),
        checkColor: WidgetStateProperty.all(colorScheme.onSecondary),
        side: BorderSide(color: colorScheme.outline, width: 1.5),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
        visualDensity: VisualDensity.compact,
      ),

      // ── SnackBar ──────────────────────────────────────────────────────────
      snackBarTheme: SnackBarThemeData(
        backgroundColor: colorScheme.inverseSurface,
        contentTextStyle: GoogleFonts.cairo(
          color: colorScheme.onInverseSurface,
          fontSize: 14,
        ),
        actionTextColor: colorScheme.secondary,
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
        elevation: 4,
      ),

      // ── BottomSheet ───────────────────────────────────────────────────────
      bottomSheetTheme: BottomSheetThemeData(
        backgroundColor: colorScheme.surface,
        modalBackgroundColor: colorScheme.surface,
        shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
        ),
        elevation: 0,
        modalElevation: 0,
        dragHandleColor: AppColors.border,
        dragHandleSize: const Size(40, 4),
      ),

      // ── Divider ───────────────────────────────────────────────────────────
      dividerTheme: DividerThemeData(
        color: colorScheme.outlineVariant,
        thickness: 1,
        space: 1,
      ),

      // ── Dialog ────────────────────────────────────────────────────────────
      dialogTheme: DialogThemeData(
        backgroundColor: colorScheme.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        titleTextStyle: GoogleFonts.cairo(
          fontSize: 18,
          fontWeight: FontWeight.w700,
          color: colorScheme.onSurface,
        ),
        contentTextStyle: GoogleFonts.cairo(
          fontSize: 14,
          fontWeight: FontWeight.w400,
          color: colorScheme.onSurfaceVariant,
        ),
      ),

      // ── ListTile ──────────────────────────────────────────────────────────
      listTileTheme: ListTileThemeData(
        contentPadding: const EdgeInsets.symmetric(horizontal: 16),
        titleTextStyle: GoogleFonts.cairo(
          fontSize: 15,
          fontWeight: FontWeight.w600,
          color: colorScheme.onSurface,
        ),
        subtitleTextStyle: GoogleFonts.cairo(
          fontSize: 13,
          color: colorScheme.onSurfaceVariant,
        ),
        iconColor: colorScheme.onSurfaceVariant,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),

      // ── Icon ──────────────────────────────────────────────────────────────
      iconTheme: IconThemeData(color: colorScheme.onSurfaceVariant, size: 24),
      primaryIconTheme: IconThemeData(color: colorScheme.onPrimary, size: 24),

      // ── Page transitions (keep consistent slide-up feel) ──────────────────
      pageTransitionsTheme: const PageTransitionsTheme(
        builders: {
          TargetPlatform.android: ZoomPageTransitionsBuilder(),
          TargetPlatform.iOS: CupertinoPageTransitionsBuilder(),
        },
      ),
    );
  }
}
