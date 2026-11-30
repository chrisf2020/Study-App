# Hive Up Frontend Guide

This guide explains the Expo/React Native frontend, what each screen and shared component does, and where to make common changes. It covers the current demo scaffold; most content is local sample data and is not connected to the backend yet.

## Run the app

From Windows Command Prompt:

```cmd
cd /d "C:\Users\Calisto\Documents\GitHub\Study-App\frontend\mobile"
npm ci
npm run web
```

`npm run web` starts Expo for the browser. `npm run start` opens the Expo development menu, while `npm run android` and `npm run ios` start the corresponding native targets. Running the iOS simulator requires macOS and Xcode.


From Powershell:
```
cd "C:\Users\Calisto\Documents\GitHub\Study-App\frontend\mobile"
Set-Location "C:\Users\Calisto\Documents\GitHub\Study-App\frontend\mobile"
npm run web
```

To check that the web bundle builds:

```cmd
npx expo export --platform web
```

## Project layout

```text
frontend/mobile/
├── App.js
├── package.json
└── src/
    ├── components/
    │   ├── AppShell.js
    │   └── UI.js
    ├── screens/
    │   ├── AccountCreationScreen.js
    │   ├── DiscussionScreen.js
    │   ├── HomeScreen.js
    │   ├── LoginScreen.js
    │   ├── MessagesScreen.js
    │   ├── ProjectsScreen.js
    │   └── SettingsScreen.js
    └── theme.js
```

## App startup and screen flow

[`App.js`](./App.js) is the app entry point. It owns three pieces of screen-flow state:

- `isLoggedIn`: chooses between the signed-out flow and the main app.
- `isCreatingAccount`: switches between login and account creation before sign-in.
- `activeScreen`: selects the screen shown inside the main app shell.

The `screens` object maps route names to screen components. The initial route is `Home`, which is the **Study Groups / Study Preferences** screen in the bottom navigation. Login and account creation are demo flows: pressing their main buttons opens the app without validating credentials or creating a backend account.

To add a screen:

1. Add a screen component under `src/screens/`.
2. Import it in `App.js` and add a name-to-component entry to `screens`.
3. If it should appear in the bottom bar, add a matching route name, label, and mark to the `tabs` array in `src/components/AppShell.js`.
4. If it should only be available from the menu, add a menu item in `AppShell.js` and decide which route or action it should trigger.

The route name in `App.js` and the tab name in `AppShell.js` must match exactly.

## Screens

### Login — `src/screens/LoginScreen.js`

Displays the username and password fields, a forgot-password label, and buttons to log in or open account creation. The input values are kept in local component state; they are not sent to an authentication service.

**Change it:** Edit the visible text and input properties in the JSX. Adjust the `StyleSheet` at the bottom of the file for layout and color. `onLogin` currently takes no arguments, so the form values stay inside this screen. For real authentication, pass the username and password to the callback, then call the authentication service from the app flow.

### Account creation — `src/screens/AccountCreationScreen.js`

Displays the account registration form. The `fields` array controls its labels, input keys, placeholders, and password masking. `values` stores what is typed locally. The create-account button currently opens the app without validating or saving the values.

**Change it:** Update the `fields` array to add, remove, or rename inputs. If a field is added, also add its key to the initial `values` object. Add validation and a backend call before invoking `onCreateAccount` when account creation is implemented.

### Study Groups / Study Preferences — `src/screens/HomeScreen.js`

This is the `Home` route shown as **Study Groups** in the bottom bar. The `preferences` array defines the schedule, location, social level, learning style, major, and skills rows. Each row currently displays a label and a “View/Edit” affordance. The “Find a Group” button is visual scaffolding and does not search for groups yet.

**Change it:** Edit `preferences` to change the rows, then adjust the associated styles in this file. Implement row editing or group discovery by adding callbacks/state or connecting the relevant API.

### Projects — `src/screens/ProjectsScreen.js`

Displays project cards from the local `projects` array. Each card includes a title, short recruiting message, avatar badge, and decorative `Honeycomb` graphic. “Create a Project” is currently a presentation-only button.

**Change it:** Replace or extend `projects` to change the sample cards. The card layout is in `ProjectsScreen`; update `Honeycomb` if the decorative pattern should change. Wire project selection and creation to routes or backend operations when those flows are available.

### Discussion — `src/screens/DiscussionScreen.js`

Displays sort controls and discussion cards from the local `posts` array. The “Most Recent” and “Most Relevant” controls update the selected style, but do not currently reorder posts. The first card has a decorative image placeholder. “Post” is a placeholder action.

**Change it:** Edit `posts` to update the examples. Implement actual sorting by deriving a sorted list from `sort`. Replace the image placeholder with real post media when available, and connect the Post action to a create-post flow.

### Messages — `src/screens/MessagesScreen.js`

Displays the local `conversations` array and filters it as the user types in “Search Names.” If there are no matches, it shows an empty-state message. Selecting a conversation does not open a chat yet.

**Change it:** Edit `conversations` to update the examples. Add a conversation-detail screen and navigation callback to make rows open messages.

### Settings — `src/screens/SettingsScreen.js`

Available from the top-left menu, rather than the bottom tabs. It shows a profile card, notification switches, account links, and a version label. The notification switches work locally, but their values are not persisted. The profile/account rows are currently presentational.

**Change it:** Edit the `preferences` array to add or change notification options. Persist switch values and profile changes when a settings API or local storage is introduced. Sign out is currently available from the app menu.

## Shared components

### `src/components/AppShell.js`

Wraps signed-in screens with the centered Hive Up app frame, top bar, scrollable content area, four-item bottom navigation, and slide-out menu.

- `tabs` defines bottom navigation labels, route names, and icon marks.
- `menuItems` defines the settings/profile/report entries. They currently navigate to Settings.
- `navigateTo` changes the active route and closes the drawer.
- The Log Out action calls the `onLogout` callback supplied by `App.js`.

Change the tab list here when the main navigation changes. Keep each tab’s `name` in sync with the route key in `App.js`. The `container` style sets the maximum web-preview width; adjust it to change the narrow, mobile-like browser layout.

### `src/components/UI.js`

Reusable display elements used across screens:

- `PageHeading`: optional eyebrow, title, description, and accessory.
- `Card`: a styled container that accepts children and an optional style override.
- `Pill`: a small label. Its `tone` must have matching styles in this file (currently `purple`, `green`, or `orange`).
- `Avatar`: initials inside a colored circle.
- `ActionButton`: a text-based button with optional `secondary` styling.
- `uiStyles`: shared row, body text, small-label, and spacing styles.

Prefer these components for repeated UI, and add new shared patterns here instead of duplicating them across screens.

### `src/theme.js`

Defines shared design tokens:

- `colors`: background, surfaces, text, accent, borders, and supporting colors.
- `spacing`: reusable spacing values from `xs` through `xl`.

Update the theme here to adjust the app-wide palette or spacing consistently. A few screen-specific shades remain in each screen’s `StyleSheet` to match the reference design.

## Styling conventions and tips

- Screens use React Native components (`View`, `Text`, `TextInput`, `Pressable`, etc.) so the same UI can run on web and native.
- Each screen keeps its styles in a `StyleSheet.create` block near the end of its file.
- Use `colors` and `spacing` from `src/theme.js` for shared values; use local styles for one-off layout.
- The main app shell is centered and capped at 480 points/pixels for a phone-like browser preview. On narrow screens it expands to the available width.
- `ScrollView` in `AppShell` handles content taller than the viewport. Keep the top bar and bottom bar in the shell rather than duplicating them inside screens.

## Current demo limitations

This frontend is a UI scaffold. Login/account creation, group search, project creation, post creation, message opening, and profile editing are not connected to backend services. Sample content and settings are held in component files/state, so changes are not persisted after refresh. Replace the local arrays and placeholder callbacks with API calls and explicit loading/error states as those features are implemented.
