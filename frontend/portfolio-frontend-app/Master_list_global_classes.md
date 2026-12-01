# Master List of Global Classes

These are the reusable classes you can use throughout your Angular components.

## Layout Classes

| Class                     | Use                                   |
| ------------------------- | ------------------------------------- |
| `.pf-app-shell`           | Main wrapper for the full app         |
| `.pf-section`             | Standard page section spacing         |
| `.pf-section-full`        | Full-height section                   |
| `.pf-section-container`   | Centers content with max width        |
| `.pf-section-header`      | Wrapper for section title/description |
| `.pf-section-eyebrow`     | Small label above section title       |
| `.pf-section-title`       | Main section title                    |
| `.pf-section-description` | Paragraph under section title         |

Example:

```html
<section class="pf-section">
  <div class="pf-section-container">
    <div class="pf-section-header">
      <span class="pf-section-eyebrow">About Me</span>
      <h2 class="pf-section-title">Building with purpose.</h2>
      <p class="pf-section-description">
        Short section description goes here.
      </p>
    </div>
  </div>
</section>
```

---

## Text Utility Classes

| Class                | Use                                   |
| -------------------- | ------------------------------------- |
| `.pf-text-primary`   | Main white text                       |
| `.pf-text-secondary` | Softer paragraph text                 |
| `.pf-text-muted`     | Small muted text                      |
| `.pf-text-blue`      | Electric blue text                    |
| `.pf-text-violet`    | Violet text                           |
| `.pf-text-magenta`   | Magenta text                          |
| `.pf-text-gradient`  | Blue → violet → magenta gradient text |
| `.pf-font-mono`      | Terminal/code font                    |

Example:

```html
<h1>
  Hi, I’m <span class="pf-text-gradient">Josette</span>.
</h1>
```

---

## Surface / Card Classes

| Class              | Use                     |
| ------------------ | ----------------------- |
| `.pf-glass-panel`  | Large glass-style panel |
| `.pf-glass-card`   | Reusable hoverable card |
| `.pf-card-surface` | Solid elevated card     |
| `.pf-soft-border`  | Very subtle border      |
| `.pf-no-border`    | Removes border          |

Example:

```html
<div class="pf-glass-card">
  <h3>Frontend Development</h3>
  <p>Angular, TypeScript, responsive UI.</p>
</div>
```

---

## Button Classes

| Class               | Use                          |
| ------------------- | ---------------------------- |
| `.pf-btn`           | Base custom portfolio button |
| `.pf-btn-primary`   | Main gradient button         |
| `.pf-btn-secondary` | Glass secondary button       |
| `.pf-btn-ghost`     | Transparent button           |
| `.pf-btn-small`     | Smaller button               |
| `.pf-btn-pill`      | Rounded pill button          |

Example:

```html
<a class="pf-btn pf-btn-primary" href="#projects">
  View Projects
</a>

<a class="pf-btn pf-btn-secondary" href="assets/resume/Josette-Rivera-Resume.pdf" download>
  Download Resume
</a>
```

---

## Tags / Pills

| Class             | Use                |
| ----------------- | ------------------ |
| `.pf-tag`         | Standard small tag |
| `.pf-tag-accent`  | Blue accent tag    |
| `.pf-tag-violet`  | Violet tag         |
| `.pf-tag-magenta` | Magenta tag        |
| `.pf-pill`        | Rounded label/pill |

Example:

```html
<span class="pf-tag pf-tag-accent">Angular</span>
<span class="pf-tag pf-tag-violet">Spring Boot</span>
<span class="pf-tag pf-tag-magenta">AI/RAG</span>
```

---

## Terminal Classes

| Class                     | Use                   |
| ------------------------- | --------------------- |
| `.pf-terminal-window`     | Full terminal wrapper |
| `.pf-terminal-header`     | Top terminal bar      |
| `.pf-terminal-dot`        | Base terminal dot     |
| `.pf-terminal-dot-red`    | Red terminal dot      |
| `.pf-terminal-dot-yellow` | Yellow terminal dot   |
| `.pf-terminal-dot-green`  | Green terminal dot    |
| `.pf-terminal-body`       | Terminal content body |
| `.pf-terminal-command`    | Green command text    |
| `.pf-terminal-output`     | Blue output text      |
| `.pf-terminal-muted`      | Muted terminal text   |

Example:

```html
<div class="pf-terminal-window">
  <div class="pf-terminal-header">
    <span class="pf-terminal-dot pf-terminal-dot-red"></span>
    <span class="pf-terminal-dot pf-terminal-dot-yellow"></span>
    <span class="pf-terminal-dot pf-terminal-dot-green"></span>
  </div>

  <div class="pf-terminal-body">
    <p><span class="pf-terminal-command">&gt; whoami</span></p>
    <p><span class="pf-terminal-output">Josette Rivera</span></p>
  </div>
</div>
```

---

## Form Classes

| Class            | Use                     |
| ---------------- | ----------------------- |
| `.pf-form-field` | Wrapper for form field  |
| `.pf-input`      | Custom input styling    |
| `.pf-textarea`   | Custom textarea styling |

Example:

```html
<div class="pf-form-field">
  <input class="pf-input" type="text" placeholder="Your name" />
</div>

<div class="pf-form-field">
  <textarea class="pf-textarea" placeholder="Your message"></textarea>
</div>
```

---

## Background Effect Classes

| Class                 | Use                              |
| --------------------- | -------------------------------- |
| `.pf-bg-grid`         | Adds subtle background grid      |
| `.pf-bg-hero-glow`    | Adds hero glow pseudo-element    |
| `.pf-bg-section-glow` | Adds section glow pseudo-element |

Example:

```html
<section class="pf-section pf-bg-hero-glow">
  ...
</section>
```

---

## Animation Classes

| Class            | Use                    |
| ---------------- | ---------------------- |
| `.pf-fade-up`    | Fade and move upward   |
| `.pf-float-soft` | Gentle floating motion |
| `.pf-pulse-glow` | Soft pulsing glow      |

Example:

```html
<div class="pf-glass-card pf-fade-up">
  ...
</div>
```

---

# Master List of CSS Variables

You can use these inside any component CSS file.

## Background Variables

```css
var(--pf-bg-primary)
var(--pf-bg-secondary)
var(--pf-bg-elevated)
var(--pf-bg-terminal)
```

## Surface Variables

```css
var(--pf-surface-glass)
var(--pf-surface-glass-strong)
```

## Accent Variables

```css
var(--pf-electric-blue)
var(--pf-neon-violet)
var(--pf-magenta)
var(--pf-orange)
```

## Text Variables

```css
var(--pf-text-primary)
var(--pf-text-secondary)
var(--pf-text-muted)
```

## Border Variable

```css
var(--pf-border-subtle)
```

## Hover Variables

```css
var(--pf-hover-violet-surface)
var(--pf-hover-blue-glow)
```

## Glow Variables

```css
var(--pf-glow-blue)
var(--pf-glow-violet)
var(--pf-glow-magenta)
```

## Terminal Variables

```css
var(--pf-terminal-green)
var(--pf-terminal-blue)
```

## Gradient Variables

```css
var(--pf-gradient-brand)
var(--pf-gradient-brand-soft)
var(--pf-gradient-hero-glow)
var(--pf-gradient-section-glow)
```

## Shadow Variables

```css
var(--pf-shadow-soft)
var(--pf-shadow-card)
var(--pf-shadow-blue-glow)
var(--pf-shadow-violet-glow)
var(--pf-shadow-magenta-glow)
```

## Layout Variables

```css
var(--pf-container-max-width)
var(--pf-section-padding-y)
var(--pf-section-padding-x)
```

## Radius Variables

```css
var(--pf-radius-sm)
var(--pf-radius-md)
var(--pf-radius-lg)
var(--pf-radius-xl)
var(--pf-radius-pill)
```

## Transition Variables

```css
var(--pf-transition-fast)
var(--pf-transition-base)
var(--pf-transition-slow)
```

## Font Variables

```css
var(--pf-font-body)
var(--pf-font-mono)
```

---

# Important Bootstrap Notes

Because you’re using Bootstrap, avoid creating global classes with names like:

```css
.btn
.card
.container
.navbar
.nav-link
.row
.col
.form-control
```

Use your own prefixed names instead:

```css
.pf-btn
.pf-glass-card
.pf-section-container
.pf-navbar
.pf-nav-link
.pf-input
```

That way Bootstrap and your custom design system can live together without fighting each other.
