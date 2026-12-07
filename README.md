# u05: Bedömd kodgranskning – Todolist

En liten Todolist i TypeScript, skriven i funktionell stil och uppdelad i moduler. Du granskar koden i en pull request från `feature` till `main`.

Delar av koden är genererad med AI. Den fungerar, men den har brister.

## Vad appen ska göra

- Lägga till en uppgift.
- Bocka av en uppgift och ta bort den.
- Visa alla, de som är kvar eller de som är klara.
- Visa hur många uppgifter som är kvar, och vilken som lades till senast.
- Börja med några exempeluppgifter.

Datan ska hanteras i funktionell stil: funktionerna tar emot data och returnerar ny data, de ändrar inte det de får in.

## Så går det till

### 1. Klona repot och hämta båda grenarna

```bash
git clone https://github.com/chasacademy-sandra-larsson/u05-kodgranskning-todolist.git
cd u05-kodgranskning-todolist
git checkout feature
git checkout main
```

`git checkout feature` hämtar grenen `feature` till din dator. Utan det steget följer den inte med när du pushar.

### 2. Skapa ett eget, tomt repo på GitHub

Gå till [github.com/new](https://github.com/new).

- Döp repot till exempel till `u05-kodgranskning-todolist`.
- Välj **Private**.
- Kryssa **inte** i README, `.gitignore` eller licens. Repot ska vara helt tomt.

### 3. Pusha till ditt repo

Byt `<ditt-användarnamn>` mot ditt namn på GitHub:

```bash
git remote set-url origin https://github.com/<ditt-användarnamn>/u05-kodgranskning-todolist.git
git push -u origin main feature
```

Kontrollera på GitHub att både `main` och `feature` finns i ditt repo. Grenväljaren finns uppe till vänster.

### 4. Bjud in mig

**Settings → Collaborators → Add people →** `chasacademy-sandra-larsson`.

### 5. Skapa pull requesten

1. **Pull requests → New pull request.**
2. Välj **base: `main`** och **compare: `feature`**. Kontrollera att det är ditt eget repo som står där.
3. Skriv en rubrik, till exempel "Granskning av Todolisten", och klicka **Create pull request**.

### 6. Kör appen

```bash
git checkout feature
npm install
npm run dev
```

Testa allt som appen ska kunna göra, enligt listan ovan.

### 7. Granska koden

1. Öppna fliken **Files changed** i pull requesten.
2. Håll muspekaren över en rad och klicka på det blå **+**.
3. Skriv din kommentar: vad, varför och hur. Klicka **Start a review** första gången och **Add review comment** för resten.

### 8. Sammanfatta och skicka

1. Klicka **Review changes** (eller **Finish your review**) uppe till höger.
2. Skriv sammanfattningen: vad är viktigast att rätta, och varför?
3. Välj **Comment** och klicka **Submit review**. Först då syns dina kommentarer.

### 9. Lämna in

Lämna in länken till ditt repo i Canvas senast **fredag 11 december kl. 23.59**.

## Om något går fel

| Felet                                                  | Det beror på                                | Gör så här                                                         |
| ------------------------------------------------------ | ------------------------------------------- | ------------------------------------------------------------------ |
| `src refspec feature does not match any` när du pushar | Du har inte hämtat `feature` (steg 1)       | `git checkout feature`, `git checkout main` och pusha igen         |
| `rejected … fetch first` när du pushar                 | Repot du skapade var inte tomt              | Skapa ett nytt repo utan README och kör steg 3 igen                |
| `Repository not found`                                 | Fel adress i `git remote set-url`           | Kopiera adressen från ditt repo på GitHub (gröna knappen **Code**) |
| _There isn't anything to compare_                      | `feature` finns inte i ditt repo            | Pusha `feature`: `git push -u origin feature`                      |
| Base repository är `chasacademy-sandra-larsson/…`      | Du har skapat pull requesten från mitt repo | Stäng den och skapa en ny från ditt eget repo                      |

## Checklista inför kodgranskning

Samma som på lektionerna.

- **Gör koden det den ska göra?** Kör den och jämför med vad den förväntas göra.
- **Leta efter:**
  - Ändrar koden originaldatan?
  - Vad händer när något går fel?
  - Kontrolleras det som kommer utifrån, till exempel det användaren skriver in eller det som läses från `localStorage`?
  - Är koden läsbar (namn, upprepning, för stora funktioner)?
- **Skriv:** vad, varför och hur på raden. Sammanfatta sist: vad är viktigast att rätta?
