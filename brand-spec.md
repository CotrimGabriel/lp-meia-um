# MeiaUM brand spec extracted from screenshot

Source: `mpkknxv1-FireShot-Capture-003---Meia-Um-Engenharia---_meiaumeng.com.br_.png`

## Color tokens

Observed key colors:
- White canvas: `#FFFFFF`
- Light section background: `#F5F5F5`
- Brand blue emphasis: `#2463EB`
- CTA green: `#3CA62A`
- Headline text: `#000000`
- Secondary text: `#838696`
- Card border: `#DADADA`

```css
:root {
  --bg:      oklch(97.0% 0.000 89.9);   /* #F5F5F5 */
  --surface: oklch(100.0% 0.000 89.9);  /* #FFFFFF */
  --fg:      oklch(30.9% 0.000 89.9);   /* #303030 */
  --muted:   oklch(62.3% 0.024 277.2);  /* #838696 */
  --border:  oklch(88.8% 0.000 89.9);   /* #DADADA */
  --accent:  oklch(54.6% 0.215 262.7);  /* #2463EB */
  --cta:     oklch(64.0% 0.187 141.0);  /* #3CA62A */

  --font-display: 'Inter', 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  --font-body:    'Inter', 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  --font-mono:    ui-monospace, 'JetBrains Mono', Menlo, monospace;
}
```

## Typography

- Rounded geometric sans, visually close to Inter/Montserrat.
- Heavy headings, approximately 700-800.
- Body and supporting text at 400-600.
- Compact line-height in headings, relaxed line-height in paragraphs.

## Component posture

- Minimal white cards with 1px light border and 10-14px radius.
- No decorative gradients; visual interest comes from photos, large type, blue emphasis words, and green CTA buttons.
- CTA buttons use green fill, white text, rounded 8-10px corners, and compact horizontal padding.
- Blue is used for emphasis text and small icons, not as the main CTA fill.
- Section rhythm alternates white and very light gray backgrounds; dark section is reserved for process/contrast.

## Competitor content logic to reuse, without visual copying

Source: `mpkknxsp-FireShot-Capture-002---Habite-se-no-DF-_-Como-Tirar_-Quanto-Custa-e-Prazo---D_arc_---_darcservicos.com.br_.png`

- Problem framing: lead with blocked sale, financing risk, tax/legal exposure, and irregular construction anxiety.
- Situation cards: let the visitor self-identify before explaining the service.
- Process framing: simple sequence from technical assessment through approval and final document.
- Proof framing: case/result cards, satisfaction indicators, and region-specific confidence for DF.
- Conversion logic: repeat WhatsApp-style CTA after high-intent sections, but keep the MeiaUM version cleaner and less repetitive.
