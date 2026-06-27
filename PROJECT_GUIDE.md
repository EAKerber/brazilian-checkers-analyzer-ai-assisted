# PROJECT_GUIDE.md

Version: 2.0  
Status: Living Document

## Vision

Build the most complete educational **Brazilian Checkers Analyzer** possible using only HTML, CSS and Vanilla JavaScript.

The goal is **not** simply to create a playable game.

The goal is to create an analysis environment comparable in philosophy to Chess.com and Lichess analysis boards, adapted for Brazilian Checkers, where the engine exists to **teach** the player.

Core priorities:

1. User understanding.
2. Explainability.
3. Stable modular architecture.
4. Incremental evolution.
5. Engine strength.

## Product Goals

The finished application should allow:

- Complete Brazilian Checkers rules (8x8).
- Human vs Engine.
- Human vs Human.
- Engine vs Engine.
- Pause engine.
- Take control of either side.
- Undo / Redo.
- Move history.
- Flip board.
- Adjustable difficulty.
- Opening recognition.
- Strategic profiles.
- Threat map.
- Heat maps.
- Best and worst moves.
- Principal variation.
- Interactive trainer.
- Visual comparison between played move and best move.
- Educational explanations.

## Development Philosophy

The project evolves through **small additive iterations**.

Never rewrite large portions.

Always:

- Add.
- Integrate.
- Validate.
- Document.

## Architecture

Preferred layers:

Core
↓
Engine
↓
Analysis
↓
Trainer
↓
UI

Dependencies must always flow downward.

## Current Development Phase

Phase A – Foundation Stabilization

Current priorities:

- Stable rendering
- Fully functional gameplay
- Robust move generation
- AI integration
- Undo/Redo
- Difficulty levels
- Board orientation
- Interaction fixes

Exit criterion:

The game must be fully playable without analysis features.

## Phase Roadmap

### Phase A
Foundation.

### Phase B
UX.

### Phase C
Engine improvements.

### Phase D
Educational analysis.

### Phase E
Product polish.

## Engine Roadmap

- Alpha-Beta
- Iterative Deepening
- Transposition Table
- Move Ordering
- Killer Moves
- History Heuristic
- Quiescence Search
- Time Management

Performance is important but must never reduce explainability.

## Analysis Roadmap

The analyzer should explain:

- Why a move is good.
- Why another move is bad.
- Tactical opportunities.
- Strategic plans.
- Material changes.
- Promotion races.
- Mobility.
- Tempo.
- Threats.

## Strategic Profiles

Instead of memorized openings, evaluation should support profiles:

- Balanced
- Aggressive
- Positional
- Promotion
- Material
- Mobility
- Center Control

Profiles modify evaluation weights.

## Architecture Decision Records

Important design decisions must be recorded inside this document.

Each record:

Decision:
Reason:
Trade-offs:
Status:

## Completion Tracking

Current estimate:

Architecture: 85%
Rules: 80%
Interface: 55%
Engine: 45%
AI: 30%
Analysis: 35%
Trainer: 20%
UX: 20%

Overall:
≈32%

Update after every iteration.

## Iteration Requirements

Every iteration must:

- Preserve compatibility.
- Update documentation.
- Register completed work.
- Register known issues.
- Register next milestone.

## Final Principle

Optimize for the next fifty iterations rather than the next one.
