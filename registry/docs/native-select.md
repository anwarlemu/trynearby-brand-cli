---
name: native-select
title: Native Select
type: registry:ui
group: ui
description: "The browser's own select, drawn as the input: white in a 2px ink outline with an 8px corner and a chevron, cream under the pointer, an orange slab when focused. Phones open the system picker."
use_for: "A pick of one from a short, plain list in a form or a filter row: a platform, a date range, a sort order."
never:
  - "A list that needs search or custom rows: use Select"
  - "Options that do something at once: use Dropdown Menu"
  - "A gray field: fields are white in the ink outline"
source: "shadcn's native select, drawn in the TryNearby tokens (brand/tokens.css, from the site's styles/tokens.css, controls.css and forms.css): the cream page and ink type, the 2px ink outline with the drawn corner and a hard ink shadow, Parkinsans for heads and labels, DM Sans for copy."
files:
  - react/components/ui/NativeSelect.tsx
examples:
  - "Filters | Filters"
  - "Sizes | Sizes | center"
---
