# Changelog — JEJAKKU UAP 29 Desember 2026

## Visual identity
- Replaced launcher/app/splash/favicon assets with the JEJAKKU journey badge.
- Updated brand palette to forest green, warm cream, sage, and terracotta.
- Redesigned the home screen with a clearer hierarchy, journey summary, quick actions, and recent activity.
- Refined bottom navigation and authentication brand header.
- Applied the new design tokens across remaining screens through shared color constants.

## Product and reliability
- Removed the non-functional Google sign-in placeholder from the login UI.
- Removed a repeated cloud-database diagnostic call from the home screen focus lifecycle.
- Limited scheduled-notification cancellation to JEJAKKU reminder notifications.
- Restricted notification deep-link routing to approved internal destinations.
- Updated app metadata and EAS project configuration.

## Data integrity
- Supabase client, Auth service, secure storage adapter, SQLite database service, cloud location service, and offline sync service were preserved unchanged.
- No `.env` file or secret key is included in the release archive.
- No database migration or destructive data operation was introduced.

## Verification status
- JSON configuration validation passed.
- Static source inspection completed.
- Dependency installation could not be completed in the current environment, so TypeScript, Expo Doctor, APK build, and device tests remain pending.
