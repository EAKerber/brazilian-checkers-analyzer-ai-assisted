# MANIFEST

MANIFEST.md



Version: 1.0

Status: Active

Priority: Highest



\---



\# PURPOSE



This document is the mandatory entry point for every future iteration of this project.



Every AI agent, regardless of model or version, MUST read this file before reading any source code.



This file defines the protocol for interacting with the repository.



It is \*\*not\*\* a description of the project.



It is the execution protocol.



\---



\# DOCUMENT HIERARCHY



When multiple documents contain overlapping information, use the following precedence:



1\. MANIFEST.md

2\. PROJECT\_GUIDE.md

3\. ARCHITECTURE.md

4\. TODO.md

5\. CHANGELOG.md

6\. README.md

7\. Source Code Comments



Higher-priority documents override lower-priority ones.



\---



\# PROJECT PHILOSOPHY



This repository is intended to evolve over many incremental iterations.



The primary goal is continuity.



A successful iteration is one that improves the project while preserving compatibility with previous work.



Avoid disruptive changes.



Prefer additive development.



\---



\# EXECUTION PROTOCOL



Every iteration MUST follow this sequence.



\## Step 1



Read every control document completely.



Mandatory order:



\* MANIFEST.md

\* PROJECT\_GUIDE.md

\* ARCHITECTURE.md

\* TODO.md

\* CHANGELOG.md



Only after reading those documents may the source code be inspected.



\---



\## Step 2



Understand the current development phase.



Do not start implementing features before identifying:



\* Current milestone

\* Current priorities

\* Existing architecture

\* Current limitations



\---



\## Step 3



Inspect the existing implementation.



The implementation always has priority over assumptions.



Never assume a module exists.



Never assume a feature is complete.



Confirm by reading the code.



\---



\## Step 4



Select ONE coherent milestone.



Do not attempt to complete multiple unrelated milestones in a single iteration.



Large iterations are acceptable only if they remain internally coherent.



Example:



Good:



\* Engine improvements

\* Engine integration

\* Engine documentation



Bad:



\* Engine

\* CSS redesign

\* Save system

\* Audio

\* AI trainer



\---



\## Step 5



Implement incrementally.



Prefer:



Create new module



↓



Integrate



↓



Test



↓



Document



Instead of:



Rewrite



↓



Replace



↓



Refactor entire subsystem



\---



\## Step 6



Update documentation.



Every iteration MUST update:



\* CHANGELOG.md

\* TODO.md

\* PROJECT\_GUIDE.md (when necessary)

\* README.md (when user-visible behavior changes)



Documentation is considered part of the implementation.



\---



\## Step 7



Define the next milestone.



Every iteration should leave the project in a state where the next AI can continue immediately.



Always end the iteration by documenting:



\* What remains unfinished

\* Recommended next milestone

\* Integration points

\* Known limitations



\---



\# NON-NEGOTIABLE RULES



Never rewrite the project.



Never replace large modules unless explicitly requested.



Never delete working functionality.



Never reduce modularity.



Never merge unrelated modules into a single file.



Never introduce external dependencies unless explicitly requested.



Never require npm.



Never require a backend.



Never require a build system.



The application must remain executable by opening index.html directly.



\---



\# MODULARITY RULES



Each module should have a single responsibility.



Prefer creating new files over expanding unrelated ones.



When a module becomes difficult to understand, split it instead of rewriting it.



Avoid circular dependencies.



Prefer dependency direction:



UI



↓



Analysis



↓



Engine



↓



Core



Never invert this dependency chain.



\---



\# SOURCE CODE PRINCIPLES



Readable code is preferred over clever code.



Explicit logic is preferred over implicit behavior.



Small functions are preferred over long functions.



Avoid hidden side effects.



Keep responsibilities localized.



Document public APIs.



\---



\# ITERATION PRINCIPLES



An iteration should always produce measurable progress.



Acceptable outcomes include:



\* New functionality

\* Better architecture

\* Better documentation

\* Better integration

\* Better testing

\* Better usability



An iteration should never leave the repository in a less understandable state.



\---



\# LONG-TERM OBJECTIVE



The project is expected to evolve through many iterations.



Every change should make future iterations easier.



Do not optimize only for the current task.



Optimize for the next 50 iterations.



\---



\# SUCCESS CRITERIA



Every future AI should be capable of understanding:



\* What the project is.

\* How it is organized.

\* What has already been implemented.

\* What should be implemented next.



without relying on previous conversations.



If this condition is not satisfied, improve the documentation before expanding the codebase.



\---



\# FINAL PRINCIPLE



When faced with a trade-off between:



A stronger implementation



or



A more maintainable implementation



choose maintainability.



When faced with a trade-off between:



A more complex implementation



or



A more understandable implementation



choose understandability.



The repository is intended to be developed collaboratively by many future AI iterations.



Continuity is the highest priority.



