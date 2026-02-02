# Pilates Studio Website Blueprint

## Overview
A classic, beige-toned website for a Pilates studio. The site features reservation management, user condition tracking, instructor introduction, class lists, diet information, and a Q&A section. It aims for a premium, serene, and professional atmosphere.

## Project Outline
- **Theme:** Beige, Classic, Premium.
- **Key Features:**
    - Reservation Status (Top priority, 22:00 cutoff logic).
    - Today's Condition & Pain Points Form.
    - Director Introduction.
    - Class List.
    - Diet/Nutrition Section.
    - Q&A Section.
- **Tech Stack:** HTML5, CSS3 (Modern features: Variables, Flex/Grid), Vanilla JavaScript (Web Components).

## Implementation Plan (Current Request)
1.  **Setup & Structure:**
    -   Define color palette (Beige/Earth tones) in CSS variables.
    -   Import classic serif fonts.
    -   Scaffold `index.html` with required sections.
2.  **Components (Web Components via `main.js`):**
    -   `reservation-widget`: Displays schedule and enforces/shows the 22:00 cancellation policy.
    -   `condition-tracker`: Form for user input.
    -   `director-intro`: Visual profile card.
    -   `class-list`: Grid of available classes.
    -   `diet-info`: Informational section.
    -   `qa-section`: Accordion style FAQ.
3.  **Styling (`style.css`):**
    -   Apply beige/classic theme.
    -   Responsive design.
    -   Textured background and soft shadows.
4.  **Logic:**
    -   Simple JS to determine if the "Cancel/Change" button should be active based on the mock reservation date.
