---
name: e2e-flow
description: Writing or updating Maestro end-to-end flows for user-visible behaviour.
---

- Flows live in `.maestro/*.yaml`; `appId: com.veliok.musclemaster`.
- One user journey per file, starting with `launchApp` and `clearState: true`.
- Select by visible text or `testID`, never by coordinates.
- Assert the outcome, not only that taps worked.
- CI runs them on an Android emulator and an iOS simulator, so avoid platform-specific UI text.
