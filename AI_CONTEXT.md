# Project APE — AI Context Guide

This file provides architectural context and guidelines for any AI coding assistant working on this repository.

## Core Architecture & State Management
- **Main State Machine**: `App.tsx` handles the global flow of the test (`welcome` -> `instruction` -> `testing` -> `transition` -> `results`).
- **IRT Engine**: `src/engine/irtEngine.ts` implements a 2-Parameter Logistic (2PL) Item Response Theory model. It dynamically adjusts difficulty based on a maximum-likelihood estimation (MLE) of the user's ability (`θ`). 
- **Time Decay Scoring**: Response time strictly affects the points awarded. Time limits range from 35s to 60s per module, with full points awarded up to 5s, decaying logarithmically thereafter.
- **Scoring Output**: The final IQ estimate uses a 68% Confidence Interval (±1.0 Standard Error multiplier).

## Key Patterns
- **Skip Functionality**: Handled universally via the `__SKIP__` answer token. This token acts similarly to a timeout, instantly terminating the question, granting 0 points, and moving the user forward without delay.
- **Module Structure**: 
  - `WorkingMemoryModule.tsx`: Has a dual-phase state (`showing` and `input`). Requires sequential answer matching (in reverse).
  - `ProcessingSpeedModule.tsx` & `SpatialLogicModule.tsx`: Standard multiple-choice modules.
- **i18n (Localization)**:
  - Managed via `src/i18n/LanguageContext.tsx` and `src/i18n/translations.ts`.
  - Supports English (`en`) and Greek (`el`).
  - Text inside React components must be translated using the `useLanguage` hook and the `t('key')` function.
  - Questions in `questionBank.ts` do not use `t('key')`. Instead, they use a dynamic language object: `{ en: string, el: string }`. Always access them in components via `question.prompt[language]` or `question.explanation[language]`.

## Important Rules for AI Assistants
1. **Never hardcode English text** in components. Always use `t('key')` from `useLanguage`.
2. **Never change the IRT estimation bounds** (`[-4, 4]`) without user permission, as it heavily impacts the Newton-Raphson convergence.
3. **Immaculate Code**: Always run the ESLint checker (`npm run lint`) before committing. Fix any `Unexpected any` types by importing `TranslationKey` from `src/i18n/translations.ts`.
4. **Questions formatting**: When adding questions to `questionBank.ts`, ensure `prompt` and `explanation` contain both `en` and `el` keys.
