


//Component Composition**
Built a modular component structure where each piece has a single responsibility:
- Dashboard orchestrates everything
- TaskList handles rendering and empty states
- TaskCard manages individual task display and editing
- TaskForm is a reusable modal for creating/editing
- TaskFilter provides all filtering controls
- TaskStats shows summary information



//Local vs Global State
//Global State** (via useTasks hook):
- Task list
- Filter settings
- Sort preferences




//Things That Went Well
- The hook-based architecture is clean and testable
- TypeScript caught many bugs early
- Component boundaries are clear and logical
- Performance is good even with many tasks

//Areas for Improvement
- Could have used a reducer for complex task operations instead of multiple useState calls
- Some components got a bit large (Dashboard especially)
- Could have extracted more shared UI components (buttons, inputs)
- Testing - didn't write tests but the structure would make them straightforward

