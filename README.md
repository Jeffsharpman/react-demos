# ⚡ Sharpman.sys | Interactive React & Cyber-Design Dashboard

> **Full-Stack Architecture & Brand Ecosystem**  
> Developed by **Oyenuga Joshua (Sharpman)**

---

## 🚀 Overview

**Sharpman.sys** is a high-performance, dark-mode cyberpunk design system and interactive dashboard application built with **React**, **Tailwind CSS**, **Zustand**, and **Lucide Icons**. It serves as both a functional portfolio and an interactive component showcase featuring live state management, utility tools, and seamless routing powered by `react-router-dom`.

---

## 🛠️ Created Components Inventory

The table below catalogs all interactive features, state management modules, and views integrated into the dashboard carousel:

| Component Name | File Path | Badge | Core Functionality & Purpose |
| :--- | :--- | :--- | :--- |
| **Form** | `src/components/Form.jsx` | `Input` | Handles user registration input validation (Name, Email, Age), state errors, and triggers success popovers. |
| **Counter** | `src/components/Counter.jsx` | `State` | Manages live increment/decrement and reset state actions with reactive styling. |
| **Todo** | `src/components/Todo.jsx` | `Todo` | Task management system supporting task creation, completion toggles, and deletion filters. |
| **ShoppingList** | `src/components/ShoppingList.jsx` | `Utility` | Interactive item manager for tracking utility and shopping goods lists. |
| **StopWatch** | `src/components/StopWatch.jsx` | `Timer` | High-precision time measurement tracking start, stop, lap, and reset ticks. |
| **CoffeeCard** | `src/components/CoffeeCard.jsx` | `Featured` | Cybernetic product card showcasing a customized coffee experience UI and details. |
| **FanCard** | `src/components/FanCard.jsx` | `Device` | Simulated IoT device controller managing power states and speed intensities. |
| **StatusSharePrompt**| `src/components/StatusSharePrompt.jsx` | `Prompt` | Input utility allowing broadcast updates or status transmissions with visual feedback. |
| **TestimonialCarousel** | `src/components/TestimonialCarousel.jsx` | `Carousel` | Displays client feedback cards in a rotating interactive sequence. |
| **About** | `src/components/About.jsx` | `Profile` | Professional bio, full-stack architect identity, and core specializations. |
| **Skills** | `src/components/Skills.jsx` | `Skills` | Technical stack cataloging backend core, frontend engineering, tools, and brand systems. |
| **Projects** | `src/components/Projects.jsx` | `Portfolio` | Featured web applications and works built in public (QuickBite, Brand System). |
| **Contact** | `src/components/Contact.jsx` | `Contact` | Interactive inquiry form with validation and popover confirmation states. |

---

## 🎯 Recommended Components to Expand Your Dashboard

To elevate your interactive dashboard collection further, here are high-impact components you can build next:

### 1. Currency Converter (`CurrencyConverter.jsx`)
* **Badge:** `Utility`
* **Purpose:** Allows users to calculate live exchange rates between major currencies (e.g., USD, EUR, GBP, NGN) with clean number inputs.

### 2. Password Strength Analyzer (`PasswordChecker.jsx`)
* **Badge:** `Security`
* **Purpose:** Evaluates input strings in real-time for length, special characters, uppercase letters, and numbers, showing a visual security progress bar.

### 3. Color Palette Generator (`ColorGenerator.jsx`)
* **Badge:** `Design`
* **Purpose:** Generates random hex code color palettes with one-click copy-to-clipboard functionality, matching your dark-mode cyber aesthetic.

### 4. Interactive Quiz / Trivia Module (`QuickQuiz.jsx`)
* **Badge:** `Interactive`
* **Purpose:** Tests technical knowledge or general trivia with multiple-choice buttons, instant score tracking, and a dynamic results summary.

### 5. Markdown Live Previewer (`MarkdownEditor.jsx`)
* **Badge:** `Editor`
* **Purpose:** Features a split-screen textarea input on one side and a real-time rendered output view on the other.

---

## 📝 Integration Snippet for New Components

To add any new components into your `Home.jsx` view array, follow this standard template:

```jsx
// 1. Import your new component at the top of Home.jsx
import CurrencyConverter from "../components/CurrencyConverter";

// 2. Insert it into your dashboardItems array object list
const dashboardItems = [
  // ... existing items ...
  {
    id: "currency",
    title: "Currency Converter",
    badge: "Utility",
    component: <CurrencyConverter/>,
  },
];