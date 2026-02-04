# SaferAI Governance Portal - Event Handler Fix Guide

## Problem

You encountered this error:

```
Error: Event handlers cannot be passed to Client Component props.
<... href="/" style={{...}} onMouseEnter={function onMouseEnter} onMouseLeave=... children=...>
                                            ^^^^^^^^^^^^^^^^^
If you need interactivity, consider converting part of this to a Client Component.
```

This error occurs in Next.js 13+ when you try to use event handlers (like `onClick`, `onMouseEnter`, `onMouseLeave`, etc.) on Server Components.

---

## Solution Overview

The fix separates components into two categories:

1. **Server Components** (in `ui.tsx`) - Static presentation components without event handlers
2. **Client Components** (in `interactive.tsx`) - Interactive components with event handlers marked with `"use client"`

---

## What Changed

### New File: `src/components/interactive.tsx`

This file contains all interactive components with the `"use client"` directive at the top:

```typescript
"use client";

export function InteractiveButton({ ... }) { ... }
export function InteractiveCard({ ... }) { ... }
export function InteractiveInput({ ... }) { ... }
export function InteractiveTextarea({ ... }) { ... }
export function InteractiveSelect({ ... }) { ... }
export function InteractiveCheckbox({ ... }) { ... }
export function InteractiveLink({ ... }) { ... }
export function InteractiveTableRow({ ... }) { ... }
export function InteractiveAlert({ ... }) { ... }
```

### Updated File: `src/components/ui.tsx`

Removed all event handlers from components. Now contains only static presentation components:

- `PageShell` - No event handlers
- `Card` - No event handlers (use `InteractiveCard` if you need hover effects)
- `Button` - No event handlers (use `InteractiveButton` for interactive buttons)
- `Badge` - No event handlers
- `Table` - No event handlers (use `InteractiveTableRow` for hover effects)
- `FormGroup` - No event handlers
- `Input` - No event handlers (use `InteractiveInput` for focus effects)
- `Select` - No event handlers (use `InteractiveSelect` for focus effects)
- `Checkbox` - No event handlers (use `InteractiveCheckbox` for interactivity)
- `Alert` - No event handlers (use `InteractiveAlert` for dismissible alerts)
- `Divider` - No event handlers
- `Toolbar` - No event handlers

### Updated Files: Form Components

- `src/components/VerifyActions.tsx` - Now uses `InteractiveButton`, `InteractiveTextarea`, `InteractiveAlert`
- `src/components/SwatDecisionForm.tsx` - Now uses `InteractiveButton`, `InteractiveTextarea`, `InteractiveAlert`

---

## How to Use

### For Static Components (Server-side rendering)

Use components from `ui.tsx`:

```typescript
import { Button, Card, Input } from "@/components/ui";

export function MyPage() {
  return (
    <Card title="Static Card">
      <Button label="Click me" />
      <Input placeholder="Enter text" />
    </Card>
  );
}
```

### For Interactive Components (Client-side rendering)

Use components from `interactive.tsx`:

```typescript
"use client";

import { InteractiveButton, InteractiveCard, InteractiveInput } from "@/components/interactive";

export function MyInteractiveComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <InteractiveCard title="Interactive Card">
      <InteractiveButton 
        label={`Clicked ${count} times`}
        onClick={() => setCount(count + 1)}
      />
      <InteractiveInput 
        placeholder="Type something..."
        onChange={(e) => console.log(e.target.value)}
      />
    </InteractiveCard>
  );
}
```

---

## Component Mapping

| Use Case | Server Component | Client Component |
|----------|-----------------|-----------------|
| Static button | `Button` | `InteractiveButton` |
| Static card | `Card` | `InteractiveCard` |
| Static input | `Input` | `InteractiveInput` |
| Static textarea | - | `InteractiveTextarea` |
| Static select | `Select` | `InteractiveSelect` |
| Static checkbox | `Checkbox` | `InteractiveCheckbox` |
| Static link | - | `InteractiveLink` |
| Static table row | - | `InteractiveTableRow` |
| Static alert | `Alert` | `InteractiveAlert` |

---

## Key Differences

### Server Components (ui.tsx)
- ✅ Can be used in Server Components
- ✅ No event handlers
- ✅ No state management
- ✅ Smaller bundle size
- ❌ No interactivity

### Client Components (interactive.tsx)
- ✅ Full interactivity with event handlers
- ✅ Can use React hooks (useState, useEffect, etc.)
- ✅ Can manage local state
- ❌ Must be marked with `"use client"`
- ❌ Slightly larger bundle size

---

## Best Practices

### 1. Use Server Components by Default

```typescript
// ✅ GOOD - Server Component
import { Card, Button } from "@/components/ui";

export default function Page() {
  return (
    <Card title="My Card">
      <Button label="Submit" />
    </Card>
  );
}
```

### 2. Only Use Client Components When Needed

```typescript
// ✅ GOOD - Client Component only for interactivity
"use client";

import { InteractiveButton } from "@/components/interactive";
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <InteractiveButton
      label={`Count: ${count}`}
      onClick={() => setCount(count + 1)}
    />
  );
}
```

### 3. Mix Server and Client Components

```typescript
// ✅ GOOD - Server Component using Client Component
import { Card } from "@/components/ui";
import { Counter } from "./Counter"; // Client Component

export default function Page() {
  return (
    <Card title="My Page">
      <Counter /> {/* Client Component inside Server Component */}
    </Card>
  );
}
```

---

## Testing the Fix

### 1. Start the development server

```bash
npm run dev
```

### 2. Visit the pages

- Home: `http://localhost:3000`
- SWAT Queue: `http://localhost:3000/swat/queue`
- Request Detail: `http://localhost:3000/swat/requests/REQ-1001`
- Verification: `http://localhost:3000/verify/REQ-1001`

### 3. Test interactivity

- Hover over cards (should show border change)
- Click buttons (should work)
- Type in inputs (should work)
- Hover over table rows (should highlight)
- Dismiss alerts (should disappear)

### 4. Check console

There should be no errors related to event handlers.

---

## Common Issues

### Issue: "Event handlers cannot be passed to Client Component props"

**Cause:** Using event handlers on Server Components

**Solution:** Use the `Interactive*` version of the component

```typescript
// ❌ WRONG
import { Button } from "@/components/ui";
<Button onClick={() => {}} /> // Error!

// ✅ CORRECT
import { InteractiveButton } from "@/components/interactive";
<InteractiveButton onClick={() => {}} />
```

### Issue: "Cannot use hooks in Server Component"

**Cause:** Using `useState` or other hooks in a Server Component

**Solution:** Add `"use client"` at the top of the file

```typescript
// ❌ WRONG
import { useState } from "react";

export function MyComponent() {
  const [count, setCount] = useState(0); // Error!
}

// ✅ CORRECT
"use client";

import { useState } from "react";

export function MyComponent() {
  const [count, setCount] = useState(0); // Works!
}
```

### Issue: Props are not updating

**Cause:** Passing non-serializable props to Server Components

**Solution:** Keep props simple (strings, numbers, booleans) or use Client Components

```typescript
// ❌ WRONG - Functions are not serializable
<Card onHover={() => {}} /> // Error!

// ✅ CORRECT - Use Client Component for functions
"use client";
<InteractiveCard onHover={() => {}} />
```

---

## Migration Guide

If you have custom components that need event handlers:

### Step 1: Create a new client component

```typescript
// src/components/my-interactive-component.tsx
"use client";

import { useState } from "react";

export function MyInteractiveComponent() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div onClick={() => setIsOpen(!isOpen)}>
      {isOpen ? "Open" : "Closed"}
    </div>
  );
}
```

### Step 2: Use it in your pages

```typescript
// src/app/my-page.tsx
import { MyInteractiveComponent } from "@/components/my-interactive-component";

export default function MyPage() {
  return <MyInteractiveComponent />;
}
```

---

## Additional Resources

- [Next.js Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Next.js Client Components](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
- [React Hooks](https://react.dev/reference/react)

---

## Summary

The fix properly separates server and client components:

- **`ui.tsx`** - Static presentation components (no event handlers)
- **`interactive.tsx`** - Interactive components (with event handlers and `"use client"`)

This follows Next.js 13+ best practices and resolves the error you encountered.

**Status:** ✅ Fixed and Ready to Use
