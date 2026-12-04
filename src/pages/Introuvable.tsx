import { Link } from 'react-router'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { Seo } from './Seo'

export function Introuvable() {
  return (
    <>
      <Seo titre="Introuvable — Garantix" description="Cette page n’existe pas, ou cet achat n’est pas dans le coffre." chemin="/" indexer={false} />
      <h1 className="visually-hidden">Page introuvable</h1>
      <EmptyState titre="Cet achat n’est pas dans le coffre" action={<Link to="/coffre">Revenir au coffre</Link>}>
        L’adresse est peut-être incomplète, ou l’achat a été retiré.
      </EmptyState>
    </>
  )
}
