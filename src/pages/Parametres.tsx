import { RadioGroup } from '../components/RadioGroup/RadioGroup'
import { Switch } from '../components/Switch/Switch'
import type { Theme } from '../domain/preferences'
import { usePreferences } from '../hooks/usePreferences'
import type { PreferencesStore } from '../services/PreferencesStore'
import styles from './Parametres.module.css'
import { Seo } from './Seo'

const THEMES = [
  { valeur: 'systeme', libelle: 'Selon l’appareil' },
  { valeur: 'clair', libelle: 'Clair' },
  { valeur: 'sombre', libelle: 'Sombre' },
] as const satisfies readonly { valeur: Theme; libelle: string }[]

type ParametresProps = {
  preferences: PreferencesStore
}

/** Réglages appliqués immédiatement et gardés dans le navigateur ; la charte graphique reste l'affichage par défaut. */
export function Parametres({ preferences }: ParametresProps) {
  const p = usePreferences(preferences)

  return (
    <div className={styles.page}>
      <Seo titre="Paramètres — Garantix" description="Thème, contraste et raccourcis clavier de Garantix." chemin="/parametres" indexer={false} />
      <header className={styles.intro}>
        <h1 className={styles.title}>Paramètres</h1>
      </header>

      <section className={styles.section} aria-labelledby="affichage-titre">
        <h2 id="affichage-titre" className={styles.sectionTitle}>
          Affichage
        </h2>
        <RadioGroup name="theme" legende="Thème" options={THEMES} valeur={p.theme} onChange={(theme) => preferences.modifier({ theme })} />
        <Switch
          id="contraste"
          label="Contraste renforcé"
          actif={p.contrasteRenforce}
          onChange={(contrasteRenforce) => preferences.modifier({ contrasteRenforce })}
        />
      </section>

      <section className={styles.section} aria-labelledby="clavier-titre">
        <h2 id="clavier-titre" className={styles.sectionTitle}>
          Clavier
        </h2>
        <Switch
          id="raccourcis"
          label="Raccourcis clavier"
          description="Une seule touche pour les actions courantes. Désactivez-les si vous utilisez un logiciel de dictée ou si elles vous gênent."
          actif={p.raccourcis}
          onChange={(raccourcis) => preferences.modifier({ raccourcis })}
        />
      </section>
    </div>
  )
}
