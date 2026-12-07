import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.15.1:0',
  releaseNotes: {
    en_US: `Updated Keep to 0.15.1.

- The Web Admin can check, trust and clear a relay's certificate pin without shell access. Confirm the new key out of band before trusting it.
- New installs use \`wss://bucket.coracle.social\` and \`wss://nos.lol\`. Existing installs keep their relays. If you use only the old default and want a backup, add \`wss://nos.lol\` to **Bunker Relays** and **FROST Relays** in **Configure**. For failover, a signing quorum must be reachable on the backup FROST relay. Update your Nostr clients with the bunker connection string that lists both relays.

No vault migration.

Full release notes: [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    es_ES: `Actualiza Keep a 0.15.1.

- La Web Admin puede comprobar, aceptar y borrar la clave de certificado fijada de un relé sin acceso a la terminal. Confirma la nueva clave por otro canal antes de aceptarla.
- Las instalaciones nuevas usan \`wss://bucket.coracle.social\` y \`wss://nos.lol\`. Las instalaciones existentes conservan sus relés. Si solo usas el relé predeterminado anterior y quieres uno de respaldo, añade \`wss://nos.lol\` a **Relés del bunker** y **Relés FROST** en **Configurar**. Para seguir firmando si falla un relé, el cuórum de firma debe ser accesible en el relé FROST de respaldo. Actualiza tus clientes Nostr con la cadena de conexión del bunker que incluye ambos relés.

No hay migración de la bóveda.

Notas de la versión completas: [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    de_DE: `Aktualisiert Keep auf 0.15.1.

- Die Web Admin kann den gespeicherten Zertifikatsschlüssel eines Relays ohne Shell-Zugriff prüfen, als vertrauenswürdig übernehmen und löschen. Bestätigen Sie den neuen Schlüssel auf einem anderen Weg, bevor Sie ihm vertrauen.
- Neue Installationen verwenden \`wss://bucket.coracle.social\` und \`wss://nos.lol\`. Bestehende Installationen behalten ihre Relays. Wenn Sie nur das bisherige Standard-Relay verwenden und ein Ersatz-Relay möchten, fügen Sie \`wss://nos.lol\` unter **Konfigurieren** zu **Bunker-Relays** und **FROST-Relays** hinzu. Damit Sie beim Ausfall eines Relays weiter signieren können, muss ein Quorum über das FROST-Ersatz-Relay erreichbar sein. Aktualisieren Sie Ihre Nostr-Clients mit der Bunker-Verbindungszeichenfolge, die beide Relays enthält.

Keine Tresormigration.

Vollständige Versionshinweise: [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    pl_PL: `Aktualizuje Keep do 0.15.1.

- Web Admin pozwala sprawdzić, zaakceptować i wyczyścić zapamiętany klucz certyfikatu przekaźnika bez dostępu do powłoki. Przed zaakceptowaniem potwierdź nowy klucz innym kanałem.
- Nowe instalacje używają \`wss://bucket.coracle.social\` i \`wss://nos.lol\`. Istniejące instalacje zachowują swoje przekaźniki. Jeśli używasz tylko dotychczasowego domyślnego przekaźnika i chcesz mieć zapasowy, dodaj \`wss://nos.lol\` do list **Przekaźniki bunkra** i **Przekaźniki FROST** w akcji **Konfiguruj**. Po awarii jednego przekaźnika musi dać się osiągnąć próg podpisu za pośrednictwem zapasowego przekaźnika FROST. Zaktualizuj klientów Nostr, używając adresu bunkra zawierającego oba przekaźniki.

Brak migracji sejfu.

Pełne informacje o wydaniu: [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
    fr_FR: `Met à jour Keep vers 0.15.1.

- La Web Admin permet de vérifier, d'approuver et d'effacer la clé de certificat mémorisée d'un relais sans accès shell. Confirmez la nouvelle clé par un autre canal avant de l'approuver.
- Les nouvelles installations utilisent \`wss://bucket.coracle.social\` et \`wss://nos.lol\`. Les installations existantes conservent leurs relais. Si vous n'utilisez que l'ancien relais par défaut et souhaitez un relais de secours, ajoutez \`wss://nos.lol\` à **Relais bunker** et **Relais FROST** dans **Configurer**. Pour continuer à signer si un relais devient indisponible, un quorum de signature doit être joignable sur le relais FROST de secours. Mettez à jour vos clients Nostr avec la chaîne de connexion du bunker qui contient les deux relais.

Aucune migration du coffre.

Notes de version complètes : [0.15.1](https://github.com/privkeyio/keep/releases/tag/v0.15.1)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
