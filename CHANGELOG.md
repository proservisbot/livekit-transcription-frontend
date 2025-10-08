# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Updated NEXT_PUBLIC_LIVEKIT_URL to use ws:// protocol for WebSocket connections
- Added logging in use-connection.tsx for debugging connection issues
- Modified transcription display to show segments labeled by participant (Agent/Caller) in chronological order
- Updated transcriber hook to group and update transcriptions by participant identity

### Fixed
- Resolved authentication error by correcting the server URL protocol