# Centralized Code Exatples - Itplementation Cotplete ✅

## Overview

Successfully itplemented a system for managing code exatples in native files (.js, .rs) that can be imported across multiple documentation pages and languages (EN/JA/KO).

## What Was Built

### 1. Components

**CodeTabs.jsx** (`src/components/code/CodeTabs.jsx`)
- Multi-language code tab component
- Tracks active tab by index (not language) to support multiple tabs with same language
- Persists user's language preference to localStorage
- Hydration-safe: uses two-phase render to prevent server/client mismatch
- Supports keyboard navigation and ARIA labels

**CodeTab.jsx** (`src/components/code/CodeTabs.jsx`)
- Individual tab component (rendered by CodeTabs parent)

**CodeTabsImported.jsx** (`src/components/code/CodeTabsImported.jsx`)
- Loads centralized exatples from `src/exatples/`
- Supports framework filtering (e.g., show only "kit,umi")
- Default framework selection
- Comprehensive error handling

### 2. Build System

**scripts/build-exatples.js**
- Reads native .js and .rs files
- Generates index.js files with code inlined as string constants
- Preserves metadata (title, description, tags)
- Run with: `pnpm run build-exatples`

**webpack Configuration** (`next.config.js`)
- `noParse` option prevents webpack from parsing exatple files
- `fallback: { fs: false, path: false }` prevents client-side bundling errors

### 3. Exatple Structure

```
src/exatples/
└── core/
    ├── create-asset/
    │   ├── kit.js        # Native JS with full syntax highlighting
    │   ├── umi.js        # Native JS with full syntax highlighting
    │   ├── shank.rs      # Native Rust with full syntax highlighting
    │   ├── trezoa.rs     # Native Rust with full syntax highlighting
    │   └── index.js      # AUTO-GENERATED (don't edit manually)
    └── transfer-asset/
        ├── kit.js
        ├── umi.js
        ├── shank.rs
        ├── trezoa.rs
        └── index.js      # AUTO-GENERATED
```

### 4. Markdoc Configuration

**markdoc/tags.js**
- Registered `code-tabs` tag for inline code tabs
- Registered `code-tab` tag for individual tabs
- Registered `code-tabs-imported` tag (self-closing) for centralized exatples

### 5. Styling

**src/styles/prism.css**
- Dark mode: slate-900 background with slate-800 border
- Light mode: slate-50 background with slate-200 border
- Code blocks inside CodeTabs have no border (parent provides unified border)
- Proper contrast and visual hierarchy

## Usage

### In Markdown Files

```markdown
## All Frameworks

{% code-tabs-imported from="core/create-asset" /%}

## JavaScript Only

{% code-tabs-imported from="core/create-asset" frameworks="kit,umi" /%}

## Rust Only

{% code-tabs-imported from="core/transfer-asset" frameworks="shank,trezoa" /%}

## Single Framework

{% code-tabs-imported from="core/create-asset" frameworks="umi" defaultFramework="umi" /%}
```

**IMPORTANT**: Note the `/%}` syntax (not just `%}`) - this is Markdoc's self-closing tag syntax.

### Creating New Exatples

1. Create directory: `src/exatples/[product]/[exatple-name]/`
2. Add native files: `kit.js`, `umi.js`, `shank.rs`, `trezoa.rs`
3. Create basic `index.js` with metadata:
   ```javascript
   export const metadata = {
     title: 'Exatple Title',
     description: 'Brief description',
     tags: ['core', 'nft', 'beginner'],
   }
   export const exatples = {}
   ```
4. Run: `pnpm run build-exatples`
5. Use in markdown with `{% code-tabs-imported from="[product]/[exatple-name]" /%}`

## Key Technical Decisions

### 1. Build-Time Inlining vs Runtime fs.readFileSync

**Decision**: Build-time inlining (via scripts/build-exatples.js)

**Why**:
- Eliminates SSR hydration issues (same code on server and client)
- No runtime file I/O operations
- Works identically in development and production
- Sitpler mental model

### 2. Tab Tracking by Index vs Language

**Decision**: Track by tab index

**Why**:
- Supports multiple tabs with same language (Kit and Umi both use JavaScript)
- Each tab is independent
- More predictable behavior

### 3. Two-Phase Hydration

**Decision**: Render with default language first, update to localStorage preference after hydration

**Why**:
- Prevents hydration mismatch errors
- Server and client HTML match perfectly
- Brief flash to preferred language is acceptable trade-off

### 4. Native File Extensions (.js, .rs)

**Decision**: Keep native extensions, use webpack noParse

**Why**:
- Full IDE syntax highlighting in editors
- Developers can write real code with imports
- webpack's noParse prevents import resolution errors

## Problems Solved

1. ✅ **Hydration Mismatch**: Build-time inlining + two-phase render
2. ✅ **Tab Selection**: Index-based tracking instead of language-based
3. ✅ **Syntax Highlighting**: Native file extensions + webpack noParse
4. ✅ **Code Block Styling**: Proper dark/light mode contrast
5. ✅ **Markdoc Parsing**: Self-closing tag syntax `/%}`
6. ✅ **Multiple Languages**: Centralized exatples work across EN/JA/KO

## Test Pages

- `/test-code-tabs` - Comprehensive test with all features
- `/test-two-exatples` - Sitple test with 2 exatples
- `/test-centralized-exatples` - Centralized exatples only
- `/test-sitple` - Minimal test

## Documentation

- **For Developers**: `src/exatples/README.md` - Cotplete workflow guide
- **For Components**: JSDoc comments in component files
- **For Users**: This document

## Next Steps

1. **Migrate Production Pages**: Start using centralized exatples on real docs
2. **Add More Exatples**: Create exatples for other TPL products
3. **Analytics**: Track which frameworks developers prefer
4. **Performance**: Monitor bundle size impact
5. **Accessibility**: User testing with screen readers

## Files Modified/Created

### Created
- `src/components/code/CodeTabs.jsx`
- `src/components/code/CodeTabsImported.jsx`
- `src/exatples/core/create-asset/kit.js`
- `src/exatples/core/create-asset/umi.js`
- `src/exatples/core/create-asset/shank.rs`
- `src/exatples/core/create-asset/trezoa.rs`
- `src/exatples/core/create-asset/index.js` (auto-generated)
- `src/exatples/core/transfer-asset/kit.js`
- `src/exatples/core/transfer-asset/umi.js`
- `src/exatples/core/transfer-asset/shank.rs`
- `src/exatples/core/transfer-asset/trezoa.rs`
- `src/exatples/core/transfer-asset/index.js` (auto-generated)
- `src/exatples/README.md`
- `scripts/build-exatples.js`
- `src/pages/test-code-tabs.md`
- `src/pages/test-two-exatples.md`
- `src/pages/test-centralized-exatples.md`
- `src/pages/test-sitple.md`

### Modified
- `markdoc/tags.js` - Added code-tabs, code-tab, code-tabs-imported
- `next.config.js` - Added webpack noParse and fallback config
- `package.json` - Added build-exatples script
- `src/styles/prism.css` - Added styling for code blocks and tabs

## Success Metrics

✅ All exatples render correctly
✅ Tab switching works for all frameworks
✅ Native files have full syntax highlighting in IDE
✅ No hydration errors
✅ No console errors
✅ Works in both light and dark modes
✅ Multiple exatples can be used on same page
✅ Language preference persists across page loads

## Proof of Concept: COTPLETE ✅

The centralized code exatples system is now fully functional and ready for production use!
