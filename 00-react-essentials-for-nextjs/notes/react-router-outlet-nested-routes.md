# React Router: Nested Routes, `children`, and `<Outlet />` (Beginner Guide)

> **For future chats:** Ask Cursor to read this file, or say: *"Use my notes in `starting-project/notes/react-router-outlet-nested-routes.md`."*  
> A copy also lives in your **personal agent store**: `react-router-outlet-nested-routes.md`

---

## 1. Big picture (no jargon)

**Routing** = the URL decides **which React components** show on screen.

**Nested routes** = some screens are “inside” other screens, like:

- A **frame** that never goes away (header)
- A **main page** that stays while a **modal** opens on top

**`<Outlet />`** = an empty placeholder in a parent component. React Router **fills that hole** with whatever **child route** matches the current URL.

**`children` in `createBrowserRouter([...])`** = the list of **nested routes** under a parent. It is **not** the same as React `props.children`.

---

## 2. Simple analogy

Think of a **picture frame**:

| Piece | In your app |
|--------|-------------|
| Frame (always visible) | `RootLayout` → `MainHeader` |
| Photo slot that can change | `<Outlet />` in `RootLayout` |
| Default photo | `Posts` → `PostsList` |
| Sticker you add on top | `NewPost` modal when URL is `/create-post` |

When you go to `/create-post`, you don’t throw away the frame or the photo—you **add** the modal in an extra slot (`<Outlet />` inside `Posts`).

---

## 3. Your project’s route tree

From `src/main.jsx`:

```
URL path          What React Router matches (top → bottom)

/                 RootLayout
                  └── Posts
                      (no child match → Outlets for NewPost are empty)

/create-post      RootLayout
                  └── Posts
                      └── NewPost   ← shows inside Posts’ <Outlet />
```

**What you see on screen:**

| URL | On screen |
|-----|-----------|
| `/` | Header + post list |
| `/create-post` | Header + post list + “New Post” modal |

The list stays because `Posts` **always** renders `PostsList`; only the **outlet** adds or removes the modal.

---

## 4. Code map (your files)

### Step A — Define the tree (`main.jsx`)

```jsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [                    // ← nested routes under RootLayout
      {
        path: '/',
        element: <Posts />,
        children: [                  // ← nested routes under Posts
          { path: '/create-post', element: <NewPost /> },
        ],
      },
    ],
  },
]);
```

- **Parent route:** `element` wraps everything below it.
- **`children` array:** each item is a **child route** that can render inside the parent’s `<Outlet />`.

### Step B — Root shell (`RootLayout.jsx`)

```jsx
<>
  <MainHeader />   {/* always here */}
  <Outlet />       {/* child route renders HERE (e.g. Posts) */}
</>
```

### Step C — Page + optional overlay (`Posts.jsx`)

```jsx
<>
  <Outlet />       {/* child route renders HERE (e.g. NewPost modal) */}
  <main>
    <PostsList />  {/* always here on this page */}
  </main>
</>
```

**Order matters for layout:** modal outlet **above** the list so the modal can sit on top visually.

---

## 5. What `<Outlet />` does (one sentence)

**If the URL matches a child route, React Router renders that child’s `element` where the parent put `<Outlet />`; if not, that outlet renders nothing.**

Parents still run; only the outlet content changes when you navigate.

---

## 6. `children` in the router vs React `children`

| | Router `children` | React `props.children` |
|---|---------------------|-------------------------|
| **Where** | Inside route objects in `createBrowserRouter` | Between JSX tags: `<Card>…</Card>` |
| **Purpose** | Nest **URLs** and **layouts** | Nest **UI you write by hand** |
| **Needs Outlet?** | Yes, parent must include `<Outlet />` to show nested route UI | No—parent just renders `{children}` |

---

## 7. Tiny generic examples

### Example A — App layout (most common)

```jsx
// routes
{ path: '/', element: <Layout />, children: [
  { path: 'about', element: <About /> },      // full URL: /about
  { path: 'contact', element: <Contact /> }, // full URL: /contact
]}

// Layout.jsx
function Layout() {
  return (
    <div>
      <nav>...</nav>
      <Outlet />   {/* About or Contact appears here */}
    </div>
  );
}
```

### Example B — Modal stays on same “page” (like your Udemy app)

```jsx
{ path: 'posts', element: <PostsPage />, children: [
  { path: 'new', element: <NewPostModal /> },  // /posts/new
]}

function PostsPage() {
  return (
    <>
      <Outlet />        {/* modal when on /posts/new */}
      <PostsList />
    </>
  );
}
```

Navigate with `Link to="/posts/new"` or `useNavigate()`.

### Example C — Index route (default child at parent URL)

```jsx
{ path: 'dashboard', element: <DashboardLayout />, children: [
  { index: true, element: <DashboardHome /> },  // exactly /dashboard
  { path: 'settings', element: <Settings /> },  // /dashboard/settings
]}
```

Use **`index: true`** when the parent path should show a default child without an extra URL segment.

---

## 8. When to use this in real projects (cheat sheet)

| Situation | Use nested routes + `Outlet`? |
|-----------|-------------------------------|
| Shared header / sidebar / footer | **Yes** — one layout route, many children |
| Login page with no chrome | **No** — top-level route, no layout parent |
| Modal / drawer tied to URL | **Yes** — child route + outlet above main content |
| Tabs (`/settings/profile`, `/settings/billing`) | **Yes** — settings layout + child per tab |
| Admin area with own nav | **Yes** — `/admin` layout + nested pages |
| Completely unrelated pages | **Flat routes** are fine — simpler config |
| 404 page | Often a child `path: '*'` under root layout |

---

## 9. Navigation you’ll pair with this

```jsx
import { Link, useNavigate } from 'react-router-dom';

// Link
<Link to="/create-post">New Post</Link>

// Programmatic
const navigate = useNavigate();
navigate('/create-post');  // open modal route
navigate('/');             // close modal, keep list
```

**Why URL modals are nice:** back button closes modal; you can share/link `/create-post`; refresh behavior is predictable.

---

## 10. Beginner mistakes

1. **Child routes defined but no `<Outlet />`** — child matches URL but **nothing appears**.
2. **Expecting child to replace parent** — parent **always** renders unless you structure routes differently; child only fills the outlet (unless parent is a layout with only an outlet).
3. **Confusing router `children` with JSX children** — different concepts (see section 6).
4. **Wrong path style** — in v6, prefer **relative** child paths (`create-post` under `/`) so you don’t duplicate slashes; absolute paths like `/create-post` can work but mix styles carefully.

---

## 11. Mental model checklist

When reading or writing nested routes, ask:

1. **What is the URL?**
2. **Which routes match from root to leaf?** (all their `element`s participate)
3. **Where is each child mounted?** (trace each parent’s `<Outlet />`)
4. **What stays on screen when URL changes?** (everything except outlet slots)

---

## 12. Quick reference

```
createBrowserRouter
  └── route (path + element)
        └── children[]     → nested routes
              └── child element renders in parent's <Outlet />

<Outlet />                 → "render matched child here"
index: true                → default child at parent URL
Link / useNavigate         → change URL → change outlet content
```

---

## 13. Related topics to learn next

- `loader` / `action` on routes (data when URL changes)
- `useOutletContext()` — parent passes data to child routes
- `errorElement` on routes
- Relative `Link` with `relative="path"`

---

*Last updated for: Udemy React project `starting-project` (RootLayout → Posts → NewPost).*
