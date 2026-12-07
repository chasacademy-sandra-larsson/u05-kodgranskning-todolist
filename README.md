# u05: Bedömd kodgranskning – Todolist

En liten Todolist i TypeScript, skriven i funktionell stil och uppdelad i moduler. Du granskar koden i pull requesten från `feature` till `main`.

Delar av koden är genererad med AI. Den fungerar, men den har brister.

## Vad appen ska göra

- Lägga till en uppgift.
- Bocka av en uppgift och ta bort den.
- Visa alla, de som är kvar eller de som är klara.
- Visa hur många uppgifter som är kvar, och vilken som lades till senast.
- Börja med några exempeluppgifter.

Datan ska hanteras i funktionell stil: funktionerna tar emot data och returnerar ny data, de ändrar inte det de får in.

## Kom igång

```bash
git checkout feature
npm install
npm run dev
```

`npm run check` kör TypeScript, ESLint och Prettier.

## Så går det till

1. Importera repot till ditt eget konto som **privat** repo med GitHub Importer: [github.com/new/import](https://github.com/new/import). Då följer alla brancher med.
2. Bjud in `chasacademy-sandra-larsson` som collaborator.
3. Skapa en pull request från `feature` till `main`.
4. Kör appen. Granska koden och skriv dina kommentarer **på de rader det gäller**: vad, varför och hur.
5. Avsluta med en **sammanfattande kommentar** på hela pull requesten: vad är viktigast att rätta, och varför?
6. Lämna in länken till ditt repo i Canvas senast **fredag 11 december kl. 23.59**.

## Checklista inför kodgranskning

- **Gör koden det den ska göra?** Kör den och jämför med listan ovan.
- **Leta efter**
  - Ändrar koden originaldatan? Till exempel med `push`, `splice` eller `todo.done = true`.
  - Vad händer när något går fel?
  - Kontrolleras det som kommer utifrån? Till exempel det användaren skriver in, eller det som läses från `localStorage`.
  - Är koden läsbar? Namn, upprepning, för stora funktioner.
- **Skriv**
  - På raden: vad, varför, hur.
  - Sist: sammanfatta. Vad är viktigast att rätta, om något?
