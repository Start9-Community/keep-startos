import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.0:0',
  releaseNotes: {
    en_US: `Updated Keep to 0.15.0.

**New**

- A **Bitcoin Spending Policy** action lets this co-signer approve key-path spends of your group's Bitcoin without asking, to addresses you list and within per-spend, fee and 24-hour limits. With it, this server can be the second signer for a Bitcoin Knots or Core wallet that spends through the new \`keep signer\` command. It is off by default, which refuses every such spend, and the kill switch still applies.

**Changes**

- When the co-signer cannot start because of a relay certificate pin, the Web Admin stays up and shows why, and nothing signs. When the relays are only unreachable at startup, Keep restarts to try again.

No vault migration.

Full release notes: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0)`,
    es_ES: `Actualiza Keep a 0.15.0.

**Novedades**

- Una acción **Política de gasto de Bitcoin** permite que este firmante conjunto apruebe sin preguntar gastos por ruta de clave de los bitcoins de tu grupo, a direcciones de tu lista y dentro de límites por gasto, de comisión y de 24 horas. Con ella, este servidor puede ser el segundo firmante de una cartera de Bitcoin Knots o Core que gasta mediante el nuevo comando \`keep signer\`. Viene desactivada, lo que rechaza todos esos gastos, y el interruptor de emergencia sigue aplicándose.

**Cambios**

- Si el firmante conjunto no puede iniciarse por la clave de certificado de un relé, la Web Admin sigue disponible y muestra el motivo, y no se firma nada. Si los relés solo son inaccesibles al inicio, Keep se reinicia para volver a intentarlo.

No hay migración de la bóveda.

Notas de la versión completas: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0)`,
    de_DE: `Aktualisiert Keep auf 0.15.0.

**Neu**

- Eine Aktion **Bitcoin-Ausgaberichtlinie** lässt diesen Mitunterzeichner Key-Path-Ausgaben der Bitcoin Ihrer Gruppe ohne Rückfrage genehmigen, an Adressen Ihrer Liste und innerhalb von Grenzen pro Ausgabe, für Gebühren und pro 24 Stunden. Damit kann dieser Server der zweite Unterzeichner einer Wallet von Bitcoin Knots oder Core sein, die über den neuen Befehl \`keep signer\` ausgibt. Sie ist standardmäßig aus und lehnt damit jede solche Ausgabe ab, und der Notschalter gilt weiterhin.

**Änderungen**

- Kann der Mitunterzeichner wegen des Zertifikatsschlüssels eines Relays nicht starten, bleibt die Web Admin erreichbar und zeigt den Grund, und es wird nichts signiert. Sind die Relays beim Start nur nicht erreichbar, startet Keep neu, um es erneut zu versuchen.

Keine Tresormigration.

Vollständige Versionshinweise: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0)`,
    pl_PL: `Aktualizuje Keep do 0.15.0.

**Nowości**

- Akcja **Zasady wydatków Bitcoin** pozwala temu współsygnatariuszowi zatwierdzać bez pytania wydatki ścieżką klucza z bitcoinów twojej grupy, na adresy z twojej listy i w limitach na wydatek, opłatę i 24 godziny. Dzięki niej ten serwer może być drugim sygnatariuszem portfela Bitcoin Knots lub Core, który wydaje przez nowe polecenie \`keep signer\`. Domyślnie jest wyłączona, co odrzuca każdy taki wydatek, a wyłącznik awaryjny nadal obowiązuje.

**Zmiany**

- Gdy współsygnatariusz nie może wystartować z powodu klucza certyfikatu przekaźnika, Web Admin pozostaje dostępny i pokazuje przyczynę, a nic nie jest podpisywane. Gdy przekaźniki są przy starcie jedynie niedostępne, Keep uruchamia się ponownie, aby spróbować jeszcze raz.

Brak migracji sejfu.

Pełne informacje o wydaniu: [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0)`,
    fr_FR: `Met à jour Keep vers 0.15.0.

**Nouveautés**

- Une action **Politique de dépense Bitcoin** permet à ce co-signataire d'approuver sans demander des dépenses par chemin de clé des bitcoins de votre groupe, vers des adresses de votre liste et dans des limites par dépense, de frais et sur 24 heures. Ce serveur peut ainsi être le second signataire d'un portefeuille Bitcoin Knots ou Core qui dépense via la nouvelle commande \`keep signer\`. Elle est désactivée par défaut, ce qui refuse toute dépense de ce type, et le coupe-circuit s'applique toujours.

**Changements**

- Si le co-signataire ne peut pas démarrer à cause de la clé de certificat d'un relais, la Web Admin reste disponible et en indique la raison, et rien n'est signé. Si les relais sont seulement injoignables au démarrage, Keep redémarre pour réessayer.

Aucune migration du coffre.

Notes de version complètes : [0.15.0](https://github.com/privkeyio/keep/releases/tag/v0.15.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
