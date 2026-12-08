/**
 * Configurazione Supabase
 *
 * URL: l'indirizzo del tuo progetto Supabase (ogni progetto ha un URL unico)
 * KEY: la chiave pubblica (publishable) - sicura da mettere nel frontend
 *      perché le RLS proteggono i dati, non la chiave
 * EMAIL_DOMAIN: dominio delle email sintetiche (l'utente digita solo l'alias,
 *      noi generiamo alias@utenti.albgri.com); è nostro, così nessun altro
 *      può ricevere posta a quegli indirizzi
 * OLD_EMAIL_DOMAIN: dominio di prima, solo per il login degli account non ancora spostati
 */
const SupabaseConfig = {
    URL: 'https://rhssnwcmlxcmlphvdezh.supabase.co',
    KEY: 'sb_publishable_f6WIwmsZZvkbDciMzNqnlQ_nuNzAGXF', // gitleaks:allow
    EMAIL_DOMAIN: 'utenti.albgri.com',
    OLD_EMAIL_DOMAIN: 'orari-ufficio.app'
};
