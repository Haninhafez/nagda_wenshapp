import 'package:flutter/material.dart';

/// Shadow tokens mapped from the CSS design system.
///
/// | CSS Variable   | Flutter constant      | Usage                         |
/// |----------------|-----------------------|-------------------------------|
/// | --shadow-xs    | AppShadows.xs         | Subtle lift — chips, badges   |
/// | --shadow-sm    | AppShadows.sm         | Small cards                   |
/// | --shadow-md    | AppShadows.md         | Default card elevation        |
/// | --shadow-lg    | AppShadows.lg         | Modals, drawers               |
/// | --shadow-xl    | AppShadows.xl         | Full-screen sheets            |
/// | --shadow-sheet | AppShadows.sheet      | Bottom-sheet top shadow       |
/// | --shadow-fab   | AppShadows.fab        | FAB / primary action button   |
class AppShadows {
  AppShadows._();

  // --shadow-xs: 0 1px 2px rgba(0,0,0,.06)
  static const List<BoxShadow> xs = [
    BoxShadow(color: Color(0x0F000000), blurRadius: 2, offset: Offset(0, 1)),
  ];

  // --shadow-sm: 0 2px 4px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.04)
  static const List<BoxShadow> sm = [
    BoxShadow(color: Color(0x14000000), blurRadius: 4, offset: Offset(0, 2)),
    BoxShadow(color: Color(0x0A000000), blurRadius: 2, offset: Offset(0, 1)),
  ];

  // --shadow-md: 0 4px 8px rgba(0,0,0,.10), 0 2px 4px rgba(0,0,0,.06)
  static const List<BoxShadow> md = [
    BoxShadow(color: Color(0x1A000000), blurRadius: 8, offset: Offset(0, 4)),
    BoxShadow(color: Color(0x0F000000), blurRadius: 4, offset: Offset(0, 2)),
  ];

  // --shadow-lg: 0 8px 24px rgba(0,0,0,.12), 0 4px 8px rgba(0,0,0,.08)
  static const List<BoxShadow> lg = [
    BoxShadow(color: Color(0x1F000000), blurRadius: 24, offset: Offset(0, 8)),
    BoxShadow(color: Color(0x14000000), blurRadius: 8, offset: Offset(0, 4)),
  ];

  // --shadow-xl: 0 16px 40px rgba(0,0,0,.14), 0 8px 16px rgba(0,0,0,.08)
  static const List<BoxShadow> xl = [
    BoxShadow(color: Color(0x24000000), blurRadius: 40, offset: Offset(0, 16)),
    BoxShadow(color: Color(0x14000000), blurRadius: 16, offset: Offset(0, 8)),
  ];

  // --shadow-sheet: 0 -4px 20px rgba(0,0,0,.10), 0 -2px 6px rgba(0,0,0,.06)
  // Negative Y offset = shadow goes upward (bottom-sheet casts shadow on content below header)
  static const List<BoxShadow> sheet = [
    BoxShadow(color: Color(0x1A000000), blurRadius: 20, offset: Offset(0, -4)),
    BoxShadow(color: Color(0x0F000000), blurRadius: 6, offset: Offset(0, -2)),
  ];

  // --shadow-fab: 0 6px 16px rgba(255,87,34,.45), 0 2px 6px rgba(255,87,34,.25)
  // Orange-tinted shadow for the primary action / FAB
  static const List<BoxShadow> fab = [
    BoxShadow(color: Color(0x73FF5722), blurRadius: 16, offset: Offset(0, 6)),
    BoxShadow(color: Color(0x40FF5722), blurRadius: 6, offset: Offset(0, 2)),
  ];
}
