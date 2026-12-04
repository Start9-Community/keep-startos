import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.1:0',
  releaseNotes: {
    en_US: `Updated Keep to 0.15.1.

**New**

- A **Bitcoin Spending Policy** action lets this co-signer approve key-path spends of your group's Bitcoin without asking, to addresses you list and within per-spend, fee and 24-hour limits. With it, this server can be the second signer for a Bitcoin Knots or Core wallet that spends through the new \`keep signer\` command. It is off by default, which refuses every such spend, and the kill switch still applies.
- The Web Admin can check, trust and clear a relay's certificate pin, so a relay refused after it replaced its certificate key can be fixed without shell access. Confirm the new key out of band before you trust it.

**Changes**

- When the co-signer cannot start because of a relay certificate pin or a spending policy it refuses, the Web Admin stays up and shows why, and nothing signs. When the relays are only unreachable at startup, Keep restarts to try again.
- New installs use two relays, \`wss://bucket.coracle.social\` and \`wss://nos.lol\`. Existing installs keep their relays. To keep signing when one relay is refused, add \`wss://nos.lol\` to **Bunker Relays** and **FROST Relays** in **Configure**. Your group's other share-holders need it in their FROST relays too, because Keep signs only with peers that share a relay with it.

No vault migration.

Full release notes: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0), [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    es_ES: `Actualiza Keep a 0.15.1.

**Novedades**

- Una acción **Política de gasto de Bitcoin** permite que este firmante conjunto apruebe sin preguntar gastos por ruta de clave de los bitcoins de tu grupo, a direcciones de tu lista y dentro de límites por gasto, de comisión y de 24 horas. Con ella, este servidor puede ser el segundo firmante de una cartera de Bitcoin Knots o Core que gasta mediante el nuevo comando \`keep signer\`. Viene desactivada, lo que rechaza todos esos gastos, y el interruptor de emergencia sigue aplicándose.
- La Web Admin puede comprobar, aceptar y borrar la clave de certificado fijada de un relé, así que un relé rechazado tras cambiar su clave de certificado se puede arreglar sin acceso a la terminal. Confirma la nueva clave por otro canal antes de aceptarla.

**Cambios**

- Si el firmante conjunto no puede iniciarse por la clave de certificado de un relé o por una política de gasto que rechaza, la Web Admin sigue disponible y muestra el motivo, y no se firma nada. Si los relés solo son inaccesibles al inicio, Keep se reinicia para volver a intentarlo.
- Las instalaciones nuevas usan dos relés, \`wss://bucket.coracle.social\` y \`wss://nos.lol\`. Las instalaciones existentes conservan sus relés. Para seguir firmando cuando se rechace un relé, añade \`wss://nos.lol\` a **Relés del bunker** y **Relés FROST** en **Configurar**. Los demás poseedores de fragmentos de tu grupo también lo necesitan en sus relés FROST, porque Keep solo firma con pares que comparten un relé con él.

No hay migración de la bóveda.

Notas de la versión completas: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0), [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    de_DE: `Aktualisiert Keep auf 0.15.1.

**Neu**

- Eine Aktion **Bitcoin-Ausgaberichtlinie** lässt diesen Mitunterzeichner Key-Path-Ausgaben der Bitcoin Ihrer Gruppe ohne Rückfrage genehmigen, an Adressen Ihrer Liste und innerhalb von Grenzen pro Ausgabe, für Gebühren und pro 24 Stunden. Damit kann dieser Server der zweite Unterzeichner einer Wallet von Bitcoin Knots oder Core sein, die über den neuen Befehl \`keep signer\` ausgibt. Sie ist standardmäßig aus und lehnt damit jede solche Ausgabe ab, und der Notschalter gilt weiterhin.
- Die Web Admin kann den gespeicherten Zertifikatsschlüssel eines Relays prüfen, als vertrauenswürdig übernehmen und löschen, sodass sich ein Relay, das nach einem Wechsel seines Zertifikatsschlüssels abgelehnt wird, ohne Shell-Zugriff beheben lässt. Bestätigen Sie den neuen Schlüssel auf einem anderen Weg, bevor Sie ihm vertrauen.

**Änderungen**

- Kann der Mitunterzeichner wegen des Zertifikatsschlüssels eines Relays oder einer abgelehnten Ausgaberichtlinie nicht starten, bleibt die Web Admin erreichbar und zeigt den Grund, und es wird nichts signiert. Sind die Relays beim Start nur nicht erreichbar, startet Keep neu, um es erneut zu versuchen.
- Neue Installationen verwenden zwei Relays, \`wss://bucket.coracle.social\` und \`wss://nos.lol\`. Bestehende Installationen behalten ihre Relays. Damit weiter signiert wird, wenn ein Relay abgelehnt wird, fügen Sie \`wss://nos.lol\` unter **Konfigurieren** zu **Bunker-Relays** und **FROST-Relays** hinzu. Die anderen Anteilsinhaber Ihrer Gruppe brauchen es ebenfalls in ihren FROST-Relays, denn Keep signiert nur mit Teilnehmern, die ein Relay mit ihm teilen.

Keine Tresormigration.

Vollständige Versionshinweise: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0), [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    pl_PL: `Aktualizuje Keep do 0.15.1.

**Nowości**

- Akcja **Zasady wydatków Bitcoin** pozwala temu współsygnatariuszowi zatwierdzać bez pytania wydatki ścieżką klucza z bitcoinów twojej grupy, na adresy z twojej listy i w limitach na wydatek, opłatę i 24 godziny. Dzięki niej ten serwer może być drugim sygnatariuszem portfela Bitcoin Knots lub Core, który wydaje przez nowe polecenie \`keep signer\`. Domyślnie jest wyłączona, co odrzuca każdy taki wydatek, a wyłącznik awaryjny nadal obowiązuje.
- Web Admin potrafi sprawdzić, zaakceptować i wyczyścić zapamiętany klucz certyfikatu przekaźnika, więc przekaźnik odrzucany po zmianie klucza certyfikatu można naprawić bez dostępu do powłoki. Przed zaakceptowaniem potwierdź nowy klucz innym kanałem.

**Zmiany**

- Gdy współsygnatariusz nie może wystartować z powodu klucza certyfikatu przekaźnika lub odrzuconych zasad wydatków, Web Admin pozostaje dostępny i pokazuje przyczynę, a nic nie jest podpisywane. Gdy przekaźniki są przy starcie jedynie niedostępne, Keep uruchamia się ponownie, aby spróbować jeszcze raz.
- Nowe instalacje używają dwóch przekaźników, \`wss://bucket.coracle.social\` i \`wss://nos.lol\`. Istniejące instalacje zachowują swoje przekaźniki. Aby podpisywać dalej, gdy jeden przekaźnik zostanie odrzucony, dodaj \`wss://nos.lol\` do **Przekaźniki bunkra** i **Przekaźniki FROST** w **Konfiguruj**. Pozostali posiadacze udziałów w twojej grupie też potrzebują go w swoich przekaźnikach FROST, ponieważ Keep podpisuje tylko z uczestnikami, z którymi dzieli przekaźnik.

Brak migracji sejfu.

Pełne informacje o wydaniu: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0), [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    fr_FR: `Met à jour Keep vers 0.15.1.

**Nouveautés**

- Une action **Politique de dépense Bitcoin** permet à ce co-signataire d'approuver sans demander des dépenses par chemin de clé des bitcoins de votre groupe, vers des adresses de votre liste et dans des limites par dépense, de frais et sur 24 heures. Ce serveur peut ainsi être le second signataire d'un portefeuille Bitcoin Knots ou Core qui dépense via la nouvelle commande \`keep signer\`. Elle est désactivée par défaut, ce qui refuse toute dépense de ce type, et le coupe-circuit s'applique toujours.
- La Web Admin peut vérifier, approuver et effacer la clé de certificat mémorisée d'un relais, ce qui permet de rétablir sans accès shell un relais refusé après le changement de sa clé de certificat. Confirmez la nouvelle clé par un autre canal avant de l'approuver.

**Changements**

- Si le co-signataire ne peut pas démarrer à cause de la clé de certificat d'un relais ou d'une politique de dépense qu'il refuse, la Web Admin reste disponible et en indique la raison, et rien n'est signé. Si les relais sont seulement injoignables au démarrage, Keep redémarre pour réessayer.
- Les nouvelles installations utilisent deux relais, \`wss://bucket.coracle.social\` et \`wss://nos.lol\`. Les installations existantes conservent leurs relais. Pour continuer à signer quand un relais est refusé, ajoutez \`wss://nos.lol\` à **Relais bunker** et **Relais FROST** dans **Configurer**. Les autres détenteurs de fragments de votre groupe en ont aussi besoin dans leurs relais FROST, car Keep ne signe qu'avec les pairs qui partagent un relais avec lui.

Aucune migration du coffre.

Notes de version complètes : [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0), [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
